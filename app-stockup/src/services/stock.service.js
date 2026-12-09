import {
    addDoc,
    collection,
    doc,
    getDoc,
    onSnapshot,
    query,
    runTransaction,
    serverTimestamp,
    updateDoc,
    where,
} from 'firebase/firestore';
import { auth, db } from './firebase.service.js';

const PRODUCTS = 'products';
const MOVEMENTS = 'movements';

function currentUid() {
    const uid = auth.currentUser?.uid;

    if (!uid) {
        throw new Error('É necessário entrar na conta para acessar o estoque.');
    }

    return uid;
}

function positiveInteger(value, field = 'Quantidade') {
    const parsed = Number(value);

    if (!Number.isInteger(parsed) || parsed <= 0) {
        throw new Error(`${field} deve ser um número inteiro maior que zero.`);
    }

    return parsed;
}

function validateProduct(data = {}) {
    const name = String(data.name ?? '').trim();
    const category = String(data.category ?? '').trim();
    const quantity = Number(data.quantity);
    const price = Number(String(data.price ?? '').replace(',', '.'));

    if (!name) throw new Error('Informe o nome do produto.');
    if (!category) throw new Error('Informe a categoria do produto.');
    if (!Number.isInteger(quantity) || quantity < 0) {
        throw new Error('A quantidade inicial deve ser um número inteiro maior ou igual a zero.');
    }
    if (!Number.isFinite(price) || price < 0) {
        throw new Error('Informe um valor unitário válido.');
    }

    return { name, category, quantity, price };
}

/** Escuta apenas os produtos do usuário autenticado. */
export function subscribeProducts(callback) {
    let uid;
    try {
        uid = currentUid();
    } catch (error) {
        callback([], error);
        return () => {};
    }

    const productsQuery = query(
        collection(db, PRODUCTS),
        where('userId', '==', uid),
    );

    return onSnapshot(
        productsQuery,
        (snapshot) => {
            const products = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data(),
            }));

            // Produtos com menor disponibilidade aparecem primeiro.
            products.sort((a, b) =>
                Number(a.quantity) - Number(b.quantity)
                || String(a.name).localeCompare(String(b.name), 'pt-BR'),
            );

            callback(products, null);
        },
        (error) => callback([], error),
    );
}

/** Escuta apenas as movimentações do usuário autenticado. */
export function subscribeMovements(callback) {
    let uid;
    try {
        uid = currentUid();
    } catch (error) {
        callback([], error);
        return () => {};
    }

    const movementsQuery = query(
        collection(db, MOVEMENTS),
        where('userId', '==', uid),
    );

    return onSnapshot(
        movementsQuery,
        (snapshot) => {
            const movements = snapshot.docs.map((document) => ({
                id: document.id,
                ...document.data(),
            }));

            movements.sort((a, b) =>
                String(b.date ?? '').localeCompare(String(a.date ?? '')),
            );

            callback(movements, null);
        },
        (error) => callback([], error),
    );
}

export async function addProduct(data) {
    const product = validateProduct(data);

    return addDoc(collection(db, PRODUCTS), {
        ...product,
        userId: currentUid(),
        createdAt: serverTimestamp(),
    });
}

export async function updateProduct(id, data) {
    const uid = currentUid();
    const reference = doc(db, PRODUCTS, id);
    const snapshot = await getDoc(reference);

    if (!snapshot.exists() || snapshot.data().userId !== uid) {
        throw new Error('Produto não encontrado.');
    }

    await updateDoc(reference, validateProduct(data));
}

/** Entrada acrescenta quantidade e registra a movimentação na mesma transação. */
export async function registerEntry({ productId, quantity, date, note }) {
    const uid = currentUid();
    const amount = positiveInteger(quantity);
    const productRef = doc(db, PRODUCTS, productId);
    const movementRef = doc(collection(db, MOVEMENTS));

    await runTransaction(db, async (transaction) => {
        const snapshot = await transaction.get(productRef);

        if (!snapshot.exists() || snapshot.data().userId !== uid) {
            throw new Error('Produto não encontrado.');
        }

        const product = snapshot.data();

        transaction.update(productRef, {
            quantity: Number(product.quantity || 0) + amount,
        });
        transaction.set(movementRef, {
            type: 'entry',
            productId,
            productName: product.name,
            category: product.category,
            quantity: amount,
            unitPrice: Number(product.price || 0),
            total: 0,
            date: date || new Date().toISOString().slice(0, 10),
            note: String(note ?? '').trim(),
            userId: uid,
            createdAt: serverTimestamp(),
        });
    });
}

/** Venda subtrai quantidade sem permitir estoque negativo. */
export async function registerSale({ items }) {
    const uid = currentUid();

    if (!Array.isArray(items) || items.length === 0) {
        throw new Error('Adicione produtos ao carrinho.');
    }

    const requested = items.map((item) => ({
        productId: item.productId,
        quantity: positiveInteger(item.quantity),
    }));
    const productRefs = requested.map((item) => doc(db, PRODUCTS, item.productId));
    const movementRef = doc(collection(db, MOVEMENTS));

    await runTransaction(db, async (transaction) => {
        const snapshots = await Promise.all(
            productRefs.map((reference) => transaction.get(reference)),
        );

        const products = snapshots.map((snapshot, index) => {
            if (!snapshot.exists() || snapshot.data().userId !== uid) {
                throw new Error('Produto não encontrado.');
            }

            const product = snapshot.data();

            if (Number(product.quantity || 0) < requested[index].quantity) {
                throw new Error(`Estoque insuficiente para ${product.name}.`);
            }

            return product;
        });

        requested.forEach((item, index) => {
            transaction.update(productRefs[index], {
                quantity: Number(products[index].quantity || 0) - item.quantity,
            });
        });

        const soldItems = requested.map((item, index) => ({
            productId: item.productId,
            productName: products[index].name,
            category: products[index].category,
            quantity: item.quantity,
            unitPrice: Number(products[index].price || 0),
        }));

        transaction.set(movementRef, {
            type: 'sale',
            items: soldItems,
            quantity: requested.reduce((sum, item) => sum + item.quantity, 0),
            total: soldItems.reduce(
                (sum, item) => sum + item.quantity * item.unitPrice,
                0,
            ),
            date: new Date().toISOString().slice(0, 10),
            note: '',
            userId: uid,
            createdAt: serverTimestamp(),
        });
    });
}

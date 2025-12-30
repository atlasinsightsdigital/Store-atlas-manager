'use server';

import { generateFinancialSummary } from '@/ai/flows/generate-financial-summary';
import type { GenerateFinancialSummaryInput } from '@/ai/flows/generate-financial-summary';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeAdminApp } from '@/firebase/admin-config';
import { Timestamp } from 'firebase-admin/firestore';

const db = getFirestore(initializeAdminApp());

export async function getFinancialSummaryAction(
  input: GenerateFinancialSummaryInput
) {
  try {
    const result = await generateFinancialSummary(input);
    return { success: true, summary: result.summary };
  } catch (error) {
    console.error('Error generating financial summary:', error);
    return { success: false, error: 'Failed to generate summary. Please try again.' };
  }
}

export async function seedDatabaseAction(userId: string) {
    if (!userId) {
        return { success: false, error: 'User not authenticated' };
    }

    const batch = db.batch();

    // Demo Orders
    const ordersData = [
        { storeOrderId: 'ATLAS-001', orderDate: new Date('2024-05-20'), orderPrice: 350, orderCost: 150, shippingCost: 30, status: 'Delivered', payoutStatus: 'waiting' },
        { storeOrderId: 'ATLAS-002', orderDate: new Date('2024-05-21'), orderPrice: 420, orderCost: 200, shippingCost: 35, status: 'Shipped', payoutStatus: 'waiting' },
        { storeOrderId: 'ATLAS-003', orderDate: new Date('2024-05-22'), orderPrice: 150, orderCost: 70, shippingCost: 25, status: 'Pending', payoutStatus: 'waiting' },
        { storeOrderId: 'ATLAS-004', orderDate: new Date(), orderPrice: 800, orderCost: 450, shippingCost: 40, status: 'Pending', payoutStatus: 'waiting' },
    ];

    ordersData.forEach(order => {
        const orderRef = db.collection('users').doc(userId).collection('orders').doc();
        batch.set(orderRef, {
            ...order,
            createdBy: userId,
            createdAt: Timestamp.fromDate(order.orderDate),
            payoutCapitalId: null,
            additionalFees: 0,
            notes: '',
        });
    });

    // Demo Capital Entries
    const capitalData = [
        { type: 'Deposit', source: 'Personal Investment', amount: 5000, createdAt: new Date('2024-05-01') },
        { type: 'Withdrawal', source: 'Other', amount: 300, createdAt: new Date('2024-05-15'), note: 'Office supplies' },
    ];

    capitalData.forEach(capital => {
        const capitalRef = db.collection('users').doc(userId).collection('capital').doc();
        batch.set(capitalRef, {
            ...capital,
            createdBy: userId,
            createdAt: Timestamp.fromDate(capital.createdAt),
        });
    });

    try {
        await batch.commit();
        return { success: true, message: 'Database seeded successfully!' };
    } catch (error) {
        console.error('Error seeding database:', error);
        return { success: false, error: 'Failed to seed database.' };
    }
}

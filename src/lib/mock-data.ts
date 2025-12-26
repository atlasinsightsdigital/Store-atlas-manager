import type { CapitalEntry } from '@/components/capital/capital-entries-table';
import type { Order } from '@/components/orders/orders-table';

export const MOCK_CAPITAL_ENTRIES: CapitalEntry[] = [
    { id: '1', transactionDate: new Date('2024-07-22'), type: 'Deposit', source: 'Store Payout', amount: 1250.75 },
    { id: '2', transactionDate: new Date('2024-07-21'), type: 'Withdrawal', source: 'Loan', amount: 500.00 },
    { id: '3', transactionDate: new Date('2024-07-20'), type: 'Deposit', source: 'Personal Investment', amount: 2000.00 },
    { id: '4', transactionDate: new Date('2024-07-19'), type: 'Withdrawal', source: 'Other', amount: 75.50 },
    { id: '5', transactionDate: new Date('2024-07-18'), type: 'Deposit', source: 'Store Payout', amount: 980.20 },
    { id: '6', transactionDate: new Date('2024-07-17'), type: 'Withdrawal', source: 'Other', amount: 120.00 },
    { id: '7', transactionDate: new Date('2024-07-15'), type: 'Deposit', source: 'Store Payout', amount: 1500.00 },
    { id: '8', transactionDate: new Date('2024-07-14'), type: 'Withdrawal', source: 'Loan', amount: 300.00 },
    { id: '9', transactionDate: new Date('2024-07-12'), type: 'Deposit', source: 'Personal Investment', amount: 1000.00 },
    { id: '10', transactionDate: new Date('2024-07-11'), type: 'Withdrawal', source: 'Other', amount: 50.00 },
    { id: '11', transactionDate: new Date('2024-07-10'), type: 'Deposit', source: 'Store Payout', amount: 850.45 },
    { id: '12', transactionDate: new Date('2024-07-09'), type: 'Withdrawal', source: 'Other', amount: 200.00 },
];

export const MOCK_ORDERS: Order[] = [
  { id: '1', orderId: '123456789', orderDate: new Date('2024-07-28'), total: 75.50, status: 'Shipped', payout: 'Received', orderPrice: 75.50, orderCost: 25, shippingCost: 10, additionalFees: 2, notes: 'Shipped via carrier' },
  { id: '2', orderId: '987654321', orderDate: new Date('2024-07-27'), total: 120.00, status: 'Pending', payout: 'Pending', orderPrice: 120.00, orderCost: 40, shippingCost: 15, additionalFees: 5, notes: '' },
  { id: '3', orderId: '555555555', orderDate: new Date('2024-07-26'), total: 45.00, status: 'Delivered', payout: 'Received', orderPrice: 45.00, orderCost: 15, shippingCost: 5, additionalFees: 1, notes: 'Delivered to customer' },
  { id: '4', orderId: '111222333', orderDate: new Date('2024-07-25'), total: 250.00, status: 'Pending', payout: 'Pending', orderPrice: 250.00, orderCost: 80, shippingCost: 20, additionalFees: 10, notes: 'Awaiting payment' },
  { id: '5', orderId: '444555666', orderDate: new Date('2024-07-24'), total: 88.25, status: 'Shipped', payout: 'Received', orderPrice: 88.25, orderCost: 30, shippingCost: 12, additionalFees: 3, notes: '' },
];

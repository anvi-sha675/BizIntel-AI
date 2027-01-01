// DEMO DATA: not from a real business or database
export const products = [['Basmati Rice 5kg', 'GR-001', 'Grocery', 42], ['Sunflower Oil 1L', 'GR-002', 'Grocery', 6], ['Notebook A4', 'ST-001', 'Stationery', 0]]
export const sales = [['TXN-1003', '2026-12-31', '₹1,250', 'Paid'], ['TXN-1002', '2026-12-30', '₹640', 'Pending'], ['TXN-1001', '2026-12-29', '₹2,100', 'Paid']]
export const stockStatus = (q) => (q === 0 ? 'Out of stock' : q < 10 ? 'Low stock' : 'In stock')

export default function statusTransaction(finalPrice) {
    if (finalPrice > 500000) return 'High Value';
    if (finalPrice > 200000) return 'Medium Value';
    return 'Low Value';
}
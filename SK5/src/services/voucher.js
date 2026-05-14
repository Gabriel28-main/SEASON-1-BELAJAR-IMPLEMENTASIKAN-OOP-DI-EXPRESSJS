export const voucherDiscount = (totalPrice, voucherCode) => {
    
    const voucherCode1 = 'HEMAT10'
    const voucherCode2 = 'POTONG20K'


    if(voucherCode === voucherCode1) {
        const diskonVoucher = totalPrice * 0.1

        const finalPrice = totalPrice - diskonVoucher
    }else if(voucherCode === voucherCode2){
        const diskonVoucher = 20000

        const finalPrice = totalPrice - diskonVoucher
    }
}
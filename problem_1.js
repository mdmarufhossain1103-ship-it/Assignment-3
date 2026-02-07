/*function signature/sample */
function newPrice(currentPrice , discount ) {
    if (( typeof currentPrice!=="number" || typeof discount!=="number") || (discount<0 || discount>100))
    {
        return "Invalid";
    }
    else{
        let discountCount=currentPrice*discount/100;
        let total=((currentPrice-discountCount).toFixed(3));
        return total;
    }
}
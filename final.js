//Problem-01: New Price for Eid Sale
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

//Problem-02: OTP Validation for Zapshift
/*function signature/sample */
function validOtp(otp) {
    if (typeof otp !=='string')
    {
        return "Invalid";
    }
    else
    {
        if(otp.length !== 8 || !otp.startsWith("ph-"))
        {
            return false;
        }
        else{
            return true;
        }
    }
}

//Problem-03: BCS Final Score Calculator
/*function signature/sample */
function finalScore (omr) {
    if (typeof omr !=='object' || Array.isArray(omr))
    {
        return "Invalid";
    }
    else
    {
        let sum=0;
        for (let key in omr)
        {
            sum+=omr[key];
        }
        if (sum>100){
            return "Invalid";
        }
        else{
            let ans=Math.round(omr.right-(omr.wrong*0.5));
            return ans;
        }
    }
}

//Problem-04: Upcoming Gono Vote
/*function signature/sample */
function gonoVote(array) {
    if (!Array.isArray(array))
    {
        return "Invalid";
    }
    else{
        let haCnt=0;
        let naCnt=0;
        for (let i=0; i<array.length; i++)
        {
            if (array[i]=="ha"){
                haCnt++;
            }
            else{
                naCnt++;
            }
        }
        if (haCnt>naCnt){
            return true;
        }
        else if (naCnt>haCnt)
        {
            return false;
        }
        else{
            return "equal";
        }
    }
}

//Problem-05: Text Analyzer for an AI Company
/*function signature/sample */
function  analyzeText(str) {
    if (typeof str!=='string'|| str.trim()===""){
        return "Invalid";
    }
    else{
        let words=str.split(" ");
        let longword="";
        for (let word of words){
            if (word.length>longword.length){
                longword=word;
            }
        }
        let cnt=str.split(" ").join("").length;
        return { longwords: longword, token: cnt };
    }
}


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
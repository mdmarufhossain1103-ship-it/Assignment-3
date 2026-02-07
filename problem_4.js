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
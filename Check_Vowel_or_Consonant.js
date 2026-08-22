 let ch = "abcdefghijklmnopqrstuvwxyz";

for(let i = 0; i < ch.length; i++)
{
    let ch1 = ch[i];

    if(ch1 == "a" || ch1 == "e" || ch1 == "i" || ch1 == "o" || ch1 == "u")
    {
        console.log(ch1 + " Vowel");
    }
    else
    {
        console.log(ch1 + " Consonant");
    }
}
console.log('jai shree ram');
//introduction of string ----


// //jab ham "text" , 'text' , `text` en tino quates ke andar kuchh bhi likhte hai, use string kahate hai.agar kuchh nhi lagaynge to js use variable manega or use dhundega or variable nhi mila to error dega text is not define.
// //String ImMutable hoti hai yani ese ham bad me change nhi kar sakte hai.
// let n1 = 'amar';
// let n2 = "raj";
// let n3 = `ram`;
// //ye sab string hai 
// console.log(n1 , typeof(n1));
// console.log(n2 , typeof(n2));
// console.log(n3 , typeof(n3));

// // amar string
// // raj string
// // ram string

// //String ak siquance of carators hai array ke jaise. kyuki ham string ke ak - ak caractors index se target kar sakte hai.
// console.log(n1[1]);//m

// //ham string ko badal nhi sakte hai lekin usme kuchh add kar sakte hai lekin add karne ke liye hame use reAsign karna hoga yani change ko hame firse usi variable me align karna hoga.
// n1 += ' Rajbhar';
// console.log(n1);//amar Rajbhar



//methods of string ----

// let str = "amar";
// console.log(str.length);//4


// //Method 1 -- slice(start,end) -- ye method stirng ka tukda nikalta hai index kause karke.Or ye -1 tak chalta hai.Esme ham Ningative values bhi de sakte hai.
// console.log(str.slice(0 , 2));//am // ese --ama-- dena chahiye tha lekin ye -1 tak chalta hai esliye esne am diya hai.
// let name = 'amarrajbhar';
// console.log(name.slice(-4, name.length));//bhar //last ke 4 index se chal rha hai. or agar last tak chalana hai to hame string ki length deni hoti hai.



// //Method 2 -- subString(start,end); -- Ye method bhi slice jaise hi kam kata hai lekin esme ham ningative values ko nhi de sakte hai.
// let str = "amarrajbhar";
// console.log(str.substring(0,4));//amar //ye -1 tak nhi chalta hai jaha takbolenge vahi tak chalega.
// console.log(str.substring(0));//amarrajbhar -- agar ham ese end value nhi denge to ye last tak ki values ko print karega.



// //Method 3 -- toUpperCase() -- es method se string uppercase me convert ho jaygi.
// //Method 4 -- toLowerCase() -- es method se string lovercase me convert ho jaygi.
// let str = "amar";
// console.log(str.toUpperCase());//AMAR
// console.log(str.toLowerCase());//amar



// //Method 5 -- concat() -- es method se 2 strings ko aapas me jodte hai.
// let str1 = 'amar ';
// let str2 = 'raj';
// console.log(str1.concat(str2));//amar raj
// console.log(str1.concat("with"," ","world"));//amar with world -- , se saprate karke multiple strs ko concate kar sakte hai.



// //Method 6 -- trim() -- es method se extra space ko hatate hai .

// let str = "         amar       ";//ye sari faltu ki space hatane ke liye trim ka use hoga.
// console.log(str.trim());//amar



// //Method 7 -- charAt() -- Jaise ham upar index se string ki value ko print kar rhe the vahi sem kam es method se bhi kar sakte hai.
// let str = "amar";
// console.log(str.charAt(2));//a



// //Method 8 -- charCodeAt() -- Es method se caractor ki ascie value ko print karte hai. small (a) ki ascie value 97 hoti hai or capital (A) ki ascii value 65 hoti hai. 
// let str = "amar";
// console.log(str.charCodeAt(2));//97

// //agar hame ascii value ko carators me convert karna pade to String.fromCharcode(65);//A method ka use karte hai.
// //Q -- hame Capital ABCD.... Z tak print karna hai ascii value ka use karke value start hogi 65 se and end hogi 90 par.
// for(let i = 65; i <= 90; i++){
//     console.log(String.fromCharCode(i));//ABCD...Z // kam ho gya simple.
// } 




//Questions --- 

// // Q1--
// //Hame string ki ak - ak charactor ko bari - bari print karna hai jaise array me karte hai.

// let str = 'Hello Amar';
// for(let i = 0; i < str.length; i++){
//     console.log(str[i]);
// }//H e l(2) o  A m a r //ye space ko bhi print karega.


// //agar reverse karnka hai to loop ko ulta start karna hoga. bas...

// let a = "amar";
// for(let i = a.length-1; i >= 0 ; i--){
//     console.log(a.charAt(i));//r a m a //es bar ham method ka use karke charactor ko pakad rhe hai.   
// }




// //Q2--
// //ab hame reverse string print karni hai yani agar raj likha hai to jar ho jana chaiye reverse to upar kar rhe hai lekin vo bari bari se next line me aata rhata hai hame bas stirng ko ulta karna hai ak hi line me.

// let a = 'raj';
// let rev = '';

// for(let i = a.length-1; i >= 0; i--){
//     rev = rev + a.charAt(i);//rev me ham + kare ya .concate() kare bat ak hi hai.
// }
// console.log(rev);//jar
// //Es tarike sekam to ho ja rha hai lekin jitni bar rev me charactor align ho rha hai utni bar new space ban rha hai or usme value align ho rhi hai matlab agar 50 bar loop chalega to 50 bar rev variable realign hoga eslye ye achha code nhi hai.



//Q3--
//Hame palandrome number dhundna hai ya text -- plandrome matlab vo text ya number jise ulta karne par vo change na ho use palandrom kahateh ai jaise rar ko rev karnge to rar hi hoga to ye palandrome text hai -- 121 ese agar rev karenge to ye 121 hi rhega to palandrome number hai. bas yani find karne ka parogram banana hai.


// let textNum = 'jaj';
// let copy = textNum;
// let rev = '';

// for(let i = textNum.length-1; i >= 0; i--){
//     rev = rev + textNum.charAt(i);
// }
// if(rev === copy) console.log('Val :',copy,'RevVal :',rev,' Palandrome');
// else console.log('Val :',copy,'RevVal :',rev,' Not Palandrome');

//es me memory jada ja rhi hai ye bhi good code nhi hai to ab ham 2 point algoritham ka use karenge ese reverse karne ke liye.


// let s = 'amar';
// let isPalandrome = true;
// let i = 0 , j = s.length-1;
// while(i<j){
//     if(s.charAt(i) !== s.charAt(j)) {
//         isPalandrome = false;
//         break;
//     }
//     i++
//     j--
// }

// if(isPalandrome) console.log('Palindrome');
// else console.log('No Plandrome');




//Q4 --
//Hame ak str milegi jo capital and small dono rhega Jaise - AmAr kuchh aisa to hame small ko capital and capital ko small karna hai.

// let s = "Amar";
// let togle = "";
// for(let i = 0; i < s.length; i++){
//     let ch = s.charCodeAt(i);
//     if(ch >= 65 && ch <= 90){
//         togle = togle + String.fromCharCode(ch + 32);//Capital leter 67 se 90 tak , small leter 97 se 122 tak jata hai dono ke beech me 32 ka gap hota hai usi ko ham add kar rhe hai.
//     }else if (ch >= 97 && ch <= 122){
//         togle = togle + String.fromCharCode(ch - 32);
//     }
// }
// console.log(togle);




//Q5 -- Friquency of each charactors
//Es bar hame Ak aisa program banana jisme hame ak str milegi or hame batana rhega ki us string me kon sa leter kitni bar aay hai jaise hamare pass hello str hai to esme h-1,e-1,l-2,o-1 to konsa leter kitni bar aay hai kuchh aise hame batana hai.

//logic -- Ye pata karne ke liye ham array ka use karenge Ham ak array banaynge 128 lenght ki taki usme small and capital dono leters ak abcd...z tak aa jay ok ab hame jo bhi caractor milega uski ascii value nikalnge or use array ki utni hi index par rakh denge or dobra vahi caractor mila to firse usi index par +1 kar denge. jaise mana hame a mila to a ki ascii value 97 hogi to array ke 97th index par ham +1 karenge or agar dobara a mila to dobara array ke 97th index par +1 karenge aise hame pata chalega ki a kitni bar aay hai. or by defoult array me 0 rakhenge. 

// let user = 'hello';
// let nums = new Array(128).fill(0);//fill se ham array me kuchh fill kar sakteh ai hamne 128 indexes par 0 likh diya hai. 
// for(let i = 0; i<user.length; i++){
//     let index = user.charCodeAt(i);
//     nums[index] += 1;
// }
// console.log(nums);//97 index par 3 aachuka hai.
// //ab arry ko retrive karnege or uski index value agar 0 se badi hogi to us value ko ham dobara caractor me convert kar denge.

// for(let i = 0; i<nums.length; i++){
//     if(nums[i] > 0){
//         console.log(String.fromCharCode(i) + ' - ' + nums[i]);
        
//     }
// }
// // e - 1
// // h - 1
// // l - 2
// // o - 1
















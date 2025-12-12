

const mobile = [
    {MODEL: "S4", BRAND:"IPHONE", COLOR: "BLACK", PRICE: 25000},
      {MODEL: "S5", BRAND:"IPHONE", COLOR: "BLUE", PRICE: 29000},
        {MODEL: "S6", BRAND:"IPHONE", COLOR: "BLACK", PRICE: 35000},
     {MODEL: "S7", BRAND:"IPHONE", COLOR: "ORANGE", PRICE: 45000},
             {MODEL: "S8", BRAND:"IPHONE", COLOR: "RED", PRICE: 55000},
               {MODEL: "S4", BRAND:"IPHONE", COLOR: "RED", PRICE: 45000},
          {MODEL: "S8", BRAND:"IPHONE", COLOR: "BLACK", PRICE: 75000},
          {MODEL: "S9", BRAND:"IPHONE", COLOR: "RED", PRICE: 75000},
          {MODEL: "S10", BRAND:"IPHONE", COLOR: "RED", PRICE: 25000},
    {MODEL: "S11", BRAND:"IPHONE", COLOR: "RED", PRICE: 55000},
           {MODEL: "S11pro", BRAND:"IPHONE", COLOR: "RED", PRICE: 25000},
    {MODEL: "S12", BRAND:"IPHONE", COLOR: "RED", PRICE: 25000},
          {MODEL: "S12pro", BRAND:"IPHONE", COLOR: "RED", PRICE: 55000},
    {MODEL: "S13", BRAND:"IPHONE", COLOR: "BLUE", PRICE: 725000},
      {MODEL: "S13pro", BRAND:"IPHONE", COLOR: "ORANGE", PRICE: 25000},
         {MODEL: "S14", BRAND:"IPHONE", COLOR: "ORANGE", PRICE: 25000},
    {MODEL: "S14pro", BRAND:"IPHONE", COLOR: "ORANGE", PRICE: 125000},
         {MODEL: "S15", BRAND:"IPHONE", COLOR: "RED", PRICE: 75000},
    {MODEL: "S15pro", BRAND:"IPHONE", COLOR: "BLACK", PRICE: 125000},
];

                // const inStock = mobile.filter((IPhone) => IPhone.PRICE === 25000 && IPhone.COLOR === "RED");
                // console.log(inStock);
               const result =[];
               mobile.forEach(item =>{
                if(item.COLOR === "RED"){
                    result.push(item);
                }
               });
                // console.log(result);
                
            
 const myNum = [1,2,3]
//  const myTotal  = myNum.reduce(function (acc, currval){
//     console.log(`acc:${acc} and currval:${currval}`);
    
//  return acc + currval
    

//  }, 0)
               
//         // console.log(myTotal);        

const newNm = myNum.reduce((acc, curr) => acc + curr);
               console.log(newNm);
               


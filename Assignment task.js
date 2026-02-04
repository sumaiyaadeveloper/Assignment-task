//     //    problem-1:Even or Odd checker

 for(let i=1;i<100;i++){
     console.log( "write the num ",i)
     if(i%2===0){
        console.log("This is num of even")
     }
     else{
         console.log("This is num of odd")
     }
 }
             // problem-2: Find largest number between3
             let x = 10;
     let y = 15;
     let z = 25;
     

      if (x >= y && x >= z) {
     console.log("The largest num is x");
 }
         else if(y>=x && y>=z){
             console.log("This is largest num y")
        }
        else{
            console.log("This is largest num z")
        }

            //  problem-3:Print Array Item  
            let aim=["Software engineer","Programmer","Front end Developer"]
             let myqualification={
               name:"Sumaiya Akter Jui",
               age:20 ,
                married : false ,                 
                
                department:"computer",
                  GPA:3.95
           }
                 console.log(aim)
                  console.log(myqualification)

                //  problem-4:Print number 1toN
                 let N =90;
                let i =1;
                while(i<=N){
                 console.log(i);
                     i++
                 }

                //  problem-5:Find  smallest number between3
               let num1=30;
               let num2=14;
               let num3=28;

               if(num1<=num2 && num1<=num3){
                console.log(" The largest num is num1")
               }
               else if(num2<=num1 && num2<=num3){
                console.log("The largest number is num2")
               }
               else{
                console.log("The largest number is num3")
               }

                    //  problem-6:Grade checker
                    let marks=85;
                    let grade;
                    if(marks>90 && marks<100){
                        console.log("A+")
                    }
                    else if(marks>80 && marks<89){
                        console.log("A")
                    }
                    else if(marks>70 && marks<79){
                        console.log("b")
                    }
                    else if(marks>60 && marks<69){
                        console.log("C")
                    }
                    else  if (marks>50 && marks<59){
                        console.log("D")
                    }
                    else{
                        console.log("F")
                    }

                   
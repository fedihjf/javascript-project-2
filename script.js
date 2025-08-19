//Reverse a String:
function reverse(str){
    return str.split("").reverse().join("")
}

//Count Characters

function countchar(str,c){
    var count=0
    for(var i=0; i < str.length; i++){
        if(str[i]==c){
            count++
        }
    }
    return count
}
console.log(countchar("hello","h"));
//Capitalize Words:
function capitalize(str){
    var array=str.split(" ")
    for(var i=0; i < array.length; i++){
        array[i]=array[i][0].toUpperCase()+array[i].slice(1)
    }
    return array.join(" ")
}
console.log(capitalize("hello my name is fedi"));

//max
function max(array)
   {
         var largest = array[0];
         for (var i = 0; i < array.length; i++)
         {
            if(array[i] > largest)
            {
               largest= array[i];
            }
         }
         return largest;

   }

   var arr = [1, 2, 3, 4, 5];
   console.log(max(arr));
//min
 function min(array)
   {
         var smallest = array[0];
         for (var i = 0; i < array.length; i++)
         {
            if(array[i] < smallest)
            {
               smallest= array[i];
            }
         }
         return smallest;

   }

   var arr = [1, 2, 3, 4, 5];
   console.log(min(arr));
//sum
function sum(numbers)
   {
       var result = 0;           
       for (var i = 0; i < numbers.length; i++) 
       {  
          result += numbers[i];
       }
       return result;            
   }

   var arr = [1, 2, 3, 4, 5];
   console.log(sum(arr));
//filter
 function filter(array, element) {

     for (var i = array.length - 1; i >= 0; i--) {
    if (array[i] === element) {
      array.splice(i, 1); 
    }
  }
  return array;
   }
   var result=filter([1, 3, 6, 2, 3], 3); 
   console.log(result); 
//factorial:
function factorial(n){
    var result=1
    var i=1
    while(i<=n){
        result=result*i
        i++
    }
    return result 
}
//prime number
function prime(n){
    var i=2
    while(i<n){
        if(n%i==0){
            return false
        }
    }
    return true
}
//Fibonacci Sequence fib(n)=fib(n-1)+fib(n-2) fib(0)=1 fib(1)=1
  function fib(n){
    var result=[1,1]
    for(var i=2;i<=n;i++){
        result.push(result[i-1]+result[i-2])
    }
    return result[n]
  }

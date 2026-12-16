const arr1 = [1,2,3,4,5]; //Packed_SMI_Elements //Most optimized //can take only decimal values
arr1.push(6.0); //now it is Packed_Double_element //now it CANT go back to PACKED_SMI

arr1.push('7'); //packed_element

arr1[10] = 11; //adds 11 to 11th posn of the array //HOLEY_ELEMENTS

console.log(arr1);
console.log(arr1.length);
console.log(arr1[9]);

// when an empty space is tried to be accessed, it makes it less optimized and also the 'undefined' "check" is very costly from the computational pov
//here bound check is passed, now this array is holey
hasOwnProperty(arr1, 9)
hasOwnProperty(arr1.prototype, 10)
hasOwnProperty(Object.prototype, 10)
//these checks are one of the most expensive checks in js therefore holes are very expensive in js

arr2 = [1,2,3,4,5]
console.log(arr2[2]); //only a 2 step operation

//once you make it a holey array, it is almost impossible to make it packed again

const arr3 = new Array(3)
//just 3 holes => HOLEY_SMI_ELEMENTS
arr3[0] = '1'
arr3[1] = '2'
arr3[2] = '3'  //HOLEY_ELEMENTS

const arr4 = []
arr4.push('1')
arr4.push('2')
arr4.push('3') //PACKED_ELEMENTS

const arr5 = [1,2,3,4,5]
arr5.push(Infinity)
arr5.push(NaN) //PACKED_DOUBLE //NO CHANCE OF CHANGING BACK


//prefer the individual methods for, for-of, forEach instead 
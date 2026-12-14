const numbers=[1, 2, 3, 4, 5];
// using map()
const even=numbers.map((num)=>(num%2==0?[num]:[]));
console.log(even);
// output: [ [], [ 2 ], [], [ 4 ], [] ]

// using flatMap()
const evenFlat=numbers.flatMap((num)=>(num%2==0?[num]:[]));
console.log(evenFlat);
// output: [ 2, 4 ]

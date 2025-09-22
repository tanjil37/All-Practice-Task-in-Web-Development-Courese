const colors = ['red', 'blue', 'green', 'yellow', 'orange']



// for(const color of colors){
//     console.log(color);
// }

// const colRev = colors.reverse();
// console.log(colRev);

const colorsReverse = [];
for(let i=colors.length-1; i>=0; i--){
   // console.log(colors[i]);
    colorsReverse.push(colors[i]);
  
}
 console.log(colorsReverse)
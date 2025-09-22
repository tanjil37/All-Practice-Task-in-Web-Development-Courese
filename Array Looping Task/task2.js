const numbers = [12, 98, 5, 41, 23, 78, 46];

const evenNumber = []
for(const number of numbers){
    if(number%2==0){
        evenNumber.push(number)
    }
}
console.log(evenNumber)
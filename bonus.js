/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {
    let currentValue = init;
    let increment = () => { 
       return ++currentValue
    }
    let decrement = () =>{ 
        return --currentValue}
    let reset = () => { 
        currentValue = init;
        return currentValue}
    return {increment, decrement, reset};
};


 const counter = createCounter(5)
 counter.increment() // 6
 counter.reset(); // 5
 counter.decrement(); // 4
  const counter2 = createCounter(0)
 counter2.increment() // 1
 counter2.increment() // 2
 counter2.decrement(); // 1
 counter2.reset(); // 0
 counter2.reset(); // 0
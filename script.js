for(let i=1; i<=50; i++) {
  // console.log(i)
  if(i%3 == 0 && i%5 == 0){
    // console.log(`${i} is a fizz buzz`);
    show.innerHTML += `<p style = "color: green">${i} is a fizz buzz</p>`
  }else if(i%3 == 0) {
    // console.log(`${i} is a fizz`);
    show.innerHTML += `<p style = "color: red">${i} is a fizz</p>`
  }else if(i%5 == 0) {
    // console.log(`${i} is a buzz`);
    show.innerHTML += `<p style = "color: blue">${i} is a buzz</p>`
  }else {
    // console.log(`${i} is neither fizz nor buzz`);
    show.innerHTML += `<p style = "color: purple">${i} neither fizz nor buzz</p>`
    
  }
}

// 3 stages of promise are pending, fulfilled and rejected
let promise = new Promise((resolve, reject) => {
  // asynchronous operation
});

const newPromise = new Promise((resolve, reject) => {
  let successs = true;
  if (successs) {
    resolve("Data fetched successfully");
  } else {
    reject("Error: Unable to fetch data");
  }
});
console.log(newPromise);
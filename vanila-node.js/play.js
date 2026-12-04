const fs = require("fs");

const requestHandler=(req, res)=>{
  const url = req.url;
  const method = req.method;
  const headers = req.headers;
  const fetchData = () => {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Done!');
    }, 1500);
  });
  return promise;
  };

  setTimeout(() => {
    console.log('Timer is done!');
    fetchData()
      .then(text => {
        console.log(text);
        return fetchData();
      })
      .then(text2 => {
        console.log(text2);
      });
  }, 2000);

  console.log('Hello!');
  console.log('Hi!');
};
module.exports = requestHandler;


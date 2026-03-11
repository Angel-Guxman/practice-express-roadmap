const procesoAsincrono = (id) => {
  return new Promise((resolve, reject) => {
    const users = { 1: "Angel", 2: "Jose" };
    setTimeout(() => {
      const user = users[id];
      if (!user) {
        reject("Error");
      } else {
        resolve(user);
      }
    }, 2000);
  });
};

const re = procesoAsincrono(1)
  .then((user) => user)
  .then((si) => console.log(si))
  .catch((error) => console.error(error));
console.log(re);

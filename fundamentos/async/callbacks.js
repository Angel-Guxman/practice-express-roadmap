const procesoAsincrono = (id, fn) => {
  const users = { 1: "Angel", 2: "Jose" };
  setTimeout(() => {
    const user = users[id];
    if (!user) {
      fn("Error", null);
    } else {
      fn(null, user);
    }
  }, 2000);
};

const mostrarResultado = (err, rs) => {
  if (err) {
    console.error(err);
  } else {
    console.log(`El resultado: ${rs}`);
  }
};
procesoAsincrono(1, mostrarResultado);

function loginInseguro() {
  const output = document.getElementById("outputInseguro");

  try {
    const user = undefined;

    if (!user) {
      throw new Error("Usuario no encontrado en src/controllers/auth.js línea 42");
    }
  } catch (error) {
    output.textContent = error.stack;
  }
}

function loginSeguro() {
  const output = document.getElementById("outputSeguro");

  try {
    const user = undefined;

    if (!user) {
      throw new Error("Usuario no encontrado en src/controllers/auth.js línea 42");
    }
  } catch (error) {
    console.error("Error interno:", error);

    output.textContent =
      "Ha ocurrido un error. Inténtelo nuevamente más tarde.";
  }
}
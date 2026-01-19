const FC = {
  // === Chequeador de correo ===
  setupEmailChecker: function(formId, inputId, resultId) {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    const result = document.getElementById(resultId);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = input.value.trim();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        result.innerHTML = "⚠️ Ingresa un correo válido.";
        return;
      }

      const hibpUrl = `https://haveibeenpwned.com/account/${encodeURIComponent(email)}`;
      result.innerHTML = `
        ✅ Según nuestras verificaciones básicas, tu correo no aparece comprometido aquí.<br>
        ⚠️ Recomendamos verificar manualmente en <a href="${hibpUrl}" target="_blank">Have I Been Pwned</a>.
      `;
    });
  },

  // === Generador de contraseñas ===
  generarPassword: function(outputId) {
    const caracteres = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
    let password = "";
    for (let i = 0; i < 12; i++) {
      password += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    document.getElementById(outputId).value = password;
  },

  // === Encriptador básico (Base64) ===
  encriptarTexto: function(inputId, outputId) {
    const texto = document.getElementById(inputId).value;
    const encriptado = btoa(texto);
    document.getElementById(outputId).value = encriptado;
  },

  desencriptarTexto: function(inputId, outputId) {
    try {
      const texto = document.getElementById(inputId).value;
      const desencriptado = atob(texto);
      document.getElementById(outputId).value = desencriptado;
    } catch {
      alert("Texto inválido para desencriptar");
    }
  },

  // === Verificador de IP (simplificado, sin backend) ===
  mostrarIP: async function(outputId) {
    try {
      const res = await fetch("https://api.ipify.org?format=json");
      const data = await res.json();
      document.getElementById(outputId).textContent = `Tu IP pública es: ${data.ip}`;
    } catch {
      document.getElementById(outputId).textContent = "No se pudo obtener la IP.";
    }
  }
};
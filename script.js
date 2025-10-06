// 🔹 Variables globales
const loginBtn = document.getElementById("loginBtn");
const registroBtn = document.getElementById("registroBtn");
const mensaje = document.getElementById("mensaje");

// 🔹 LOGIN
loginBtn.addEventListener("click", () => {
  const email = document.getElementById("emailLogin").value;
  const password = document.getElementById("passwordLogin").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(userCredential => {
      const user = userCredential.user;

      // Si es el admin
      if(user.email === "agustinavictoriamendoza95@gmail.com"){
        window.location = "admin.html";
      } else {
        // Revisar si el usuario está aprobado
        database.ref("usuarios/" + user.uid + "/aprobado").get()
          .then(snapshot => {
            if(snapshot.exists() && snapshot.val() === true){
              window.location = "noticias.html";
            } else {
              alert("Tu usuario aún no ha sido aprobado por el admin.");
              auth.signOut();
            }
          })
          .catch(err => {
            mensaje.textContent = "Error al verificar aprobado: " + err.message;
            mensaje.style.color = "red";
          });
      }
    })
    .catch(error => {
      mensaje.textContent = error.message;
      mensaje.style.color = "red";
    });
});

// 🔹 REGISTRO
registroBtn.addEventListener("click", () => {
  const nombre = document.getElementById("nombreRegistro").value;
  const email = document.getElementById("emailRegistro").value;
  const password = document.getElementById("passwordRegistro").value;

  if(!nombre || !email || !password){
    mensaje.textContent = "Completá todos los campos";
    mensaje.style.color = "red";
    return;
  }

  auth.createUserWithEmailAndPassword(email, password)
    .then(userCredential => {
      const user = userCredential.user;

      // 🔹 Guardar usuario en Realtime Database con aprobado:false
      database.ref("usuarios/" + user.uid).set({
        nombre: nombre,
        email: email,
        aprobado: false
      })
      .then(() => {
        mensaje.textContent = "Usuario registrado. Esperando aprobación del admin.";
        mensaje.style.color = "green";
      })
      .catch(err => {
        mensaje.textContent = "Error al guardar usuario en DB: " + err.message;
        mensaje.style.color = "red";
      });

    })
    .catch(error => {
      mensaje.textContent = error.message;
      mensaje.style.color = "red";
    });
});

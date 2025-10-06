// 🔹 Verificar sesión del admin
auth.onAuthStateChanged(user => {
  if(!user){
    window.location = "index.html";
  } else if(user.email !== "agustinavictoriamendoza95@gmail.com"){
    alert("No tenés permisos para acceder.");
    auth.signOut();
    window.location = "index.html";
  } else {
    mostrarUsuariosPendientes();
  }
});

// 🔹 Mostrar usuarios pendientes
function mostrarUsuariosPendientes(){
  const lista = document.getElementById("listaUsuarios");

  database.ref("usuarios").on("value", snapshot => {
    lista.innerHTML = "";
    snapshot.forEach(child => {
      const u = child.val();
      if(u.aprobado === false){
        const li = document.createElement("li");
        li.textContent = `${u.nombre} - ${u.email}`;

        const aprobarBtn = document.createElement("button");
        aprobarBtn.textContent = "Aprobar";
        aprobarBtn.addEventListener("click", () => {
          database.ref("usuarios/" + child.key).update({aprobado:true});
          li.remove();
        });

        li.appendChild(aprobarBtn);
        lista.appendChild(li);
      }
    });
  });
}

// 🔹 Publicar noticias
document.getElementById("publicarBtn").addEventListener("click", () => {
  const titulo = document.getElementById("tituloNoticia").value;
  const contenido = document.getElementById("contenidoNoticia").value;

  if(titulo && contenido){
    database.ref("noticias").push({
      titulo: titulo,
      contenido: contenido,
      fecha: new Date().toLocaleString()
    }).then(()=>{
      alert("¡Noticia publicada!");
      document.getElementById("tituloNoticia").value = "";
      document.getElementById("contenidoNoticia").value = "";
    });
  } else {
    alert("Completá todos los campos");
  }
});

// 🔹 Cerrar sesión
document.getElementById("cerrarSesionBtn").addEventListener("click", () => {
  auth.signOut().then(()=> window.location = "index.html");
});

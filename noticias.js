auth.onAuthStateChanged(user => {
  if(!user){
    window.location = "index.html";
  } else {
    mostrarNoticias();
  }
});

function mostrarNoticias(){
  const lista = document.getElementById("listaNoticias");
  database.ref("noticias").on("value", snapshot => {
    lista.innerHTML = "";
    snapshot.forEach(child => {
      const n = child.val();
      const li = document.createElement("li");
      li.innerHTML = `<strong>${n.titulo}</strong> <em>(${n.fecha})

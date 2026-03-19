// 🔥 CONFIGURAÇÃO DO FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyB0SPzY4Ln6kMUnKq3Mo603GHy_ejs8zs",
  authDomain: "chat-secreto-jhe.firebaseapp.com",
  databaseURL: "https://chat-secreto-jhe-default-rtdb.firebaseio.com",
  projectId: "chat-secreto-jhe",
};

// iniciar firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// cria ID único
let userId = localStorage.getItem("userId") || Date.now();
localStorage.setItem("userId", userId);

// 🔐 PRIMEIRA SENHA (SEM USUÁRIO)
function verificar1(){
  const senha = document.getElementById('senha1').value;

  if(senha === '170426'){
    document.getElementById('page1').classList.add('hidden');
    document.getElementById('page2').classList.remove('hidden');
  } else {
    alert('Senha incorreta');
  }
}

// 🔐 SEGUNDA SENHA
function verificar2(){
  const senha = document.getElementById('senha2').value;

  if(senha === '091025'){
    document.getElementById('page2').classList.add('hidden');
    document.getElementById('page3').classList.remove('hidden');
  } else {
    alert('Senha incorreta');
  }
}

// 💬 abrir/fechar chat
function toggleChat(){
  const chat = document.getElementById('chatBox');
  chat.style.display = chat.style.display === 'flex' ? 'none' : 'flex';
}

// 📩 enviar mensagem
function enviar(){
  const input = document.getElementById('msgInput');
  const texto = input.value;

  if(!texto) return;

  db.ref("chat").push({
    user: userId,
    texto: texto
  });

  input.value = '';
}

// 🔄 receber mensagens em tempo real
db.ref("chat").on("value", snapshot => {
  const msgs = document.getElementById('msgs');
  msgs.innerHTML = '';

  snapshot.forEach(child => {
    const d = child.val();

    const div = document.createElement('div');
    div.className = d.user == userId ? 'msg-user' : 'msg-admin';
    div.textContent = d.texto;

    msgs.appendChild(div);
  });
});
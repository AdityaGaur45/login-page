
// Toggle between sign in / sign up
const btnSignIn = document.getElementById('btn-signin');
const btnSignUp = document.getElementById('btn-signup');
const formSignIn = document.getElementById('form-signin');
const formSignUp = document.getElementById('form-signup');

function setActive(mode) {
  if(mode === 'signin'){
    btnSignIn.classList.add('bg-white');
    btnSignUp.classList.remove('bg-white');
    formSignIn.classList.remove('hidden');
    formSignUp.classList.add('hidden');
  } else {
    btnSignUp.classList.add('bg-white');
    btnSignIn.classList.remove('bg-white');
    formSignUp.classList.remove('hidden');
    formSignIn.classList.add('hidden');
  }
}
btnSignIn.addEventListener('click', e=>{e.preventDefault(); setActive('signin');});
btnSignUp.addEventListener('click', e=>{e.preventDefault(); setActive('signup');});

// Password toggle
document.querySelectorAll('.toggle-pw').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const target = document.getElementById(btn.dataset.target);
    if(target.type==='password'){target.type='text'; btn.textContent='Hide';} 
    else{target.type='password'; btn.textContent='Show';}
  });
});

// Firebase REST API
const firebaseURL = 'https://login-2d2a0-default-rtdb.europe-west1.firebasedatabase.app/';

// Sign Up
formSignUp.addEventListener('submit', e=>{
  e.preventDefault();
  const name = formSignUp.name.value.trim();
  const emailKey = formSignUp.email.value.trim().replace('.', '_');
  const password = formSignUp.password.value;

  fetch(`${firebaseURL}users/${emailKey}.json`).then(res=>res.json()).then(data=>{
    if(data){ alert('User exists. Login instead.'); }
    else{
      fetch(`${firebaseURL}users/${emailKey}.json`, {
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({name, email: formSignUp.email.value, password})
      }).then(()=>{
        alert('Sign up successful!');
        setActive('signin');
      }).catch(err=>alert('Error: '+err));
    }
  }).catch(err=>alert('Error: '+err));
});

// Sign In
formSignIn.addEventListener('submit', e=>{
  e.preventDefault();
  const emailKey = formSignIn.email.value.trim().replace('.', '_');
  const password = formSignIn.password.value;

  fetch(`${firebaseURL}users/${emailKey}.json`).then(res=>res.json()).then(data=>{
    if(!data){ alert('User not found. Sign up first.'); }
    else if(data.password === password){
      alert('Login successful!');
      window.location.href='dashboard.html';
    } else{ alert('Incorrect password.'); }
  }).catch(err=>alert('Error: '+err));
});

setActive('signin');

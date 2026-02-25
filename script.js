
// Mudar cor do header 
document.querySelector('#container').addEventListener('click', () =>
  document.querySelector('header').style.backgroundColor = 'white'
);


// Mostrar e esconder o ranking dos fãs
document.querySelector('.btn-toggle').addEventListener('click', () =>
  document.querySelector('.area-ranking').classList.toggle('ativo')
);



// Interação com o mouse
const div1 = document.getElementById('div1');
const guardar = document.getElementById('guardar');

div1?.addEventListener('mouseover', () => guardar.textContent = "Você está dentro!");
div1?.addEventListener('mouseout', () => guardar.textContent = "Você faz parte do fã clube!");

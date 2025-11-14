document.getElementById('send-button').addEventListener('click', sendMessage);
document.getElementById('user-input').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});
function sendMessage() {
  const userInput = document.getElementById('user-input').value;
  if (userInput.trim() === '') return;
  appendMessage(userInput, 'user');
  document.getElementById('user-input').value = '';
  setTimeout(() => {
    const botResponse = getBotResponse(userInput);
    appendMessage(botResponse, 'bot');
  }, 1000);
}
function appendMessage(message, sender) {
  const messageElement = document.createElement('div');
  messageElement.classList.add('message', sender);
  messageElement.textContent = message;
  document.getElementById('chat-body').appendChild(messageElement);
  document.getElementById('chat-body').scrollTop = document.getElementById('chat-body').scrollHeight;
}
function getBotResponse(input) {
  const responses = {
    'hola': 'Hola amig@, Puedo ayudarte en algo?',
    'como estas': 'Soy un bot, pero estoy funcionando correctamente!',
    'adios': 'Adios, espero que tengas un bonito dia!',
    'gracias': 'De nada, estoy aqui para ayudarte!',
    'que puedes hacer': 'Puedo responder preguntas simples y ayudarte con información básica.',
    'ayuda': 'Claro, ¿en qué necesitas ayuda?',
    'para que sirves': 'Soy un bot de chat, puedo responder preguntas y ayudarte con información básica.',
    'cual es la mision de la empresa': 'Prestar estos servicios dentro de un ambiente ético de exigencia y garantía de calidad para satisfacer oportunamente las necesidades de nuestros clientes segun las normas y estandares para la garantizar la seguridad y todos los usuarios.',
    'quien es el fundador': 'El fundador de la empresa es gor Pacifico Ledezma Vera, un visionario en el campo de la construccion.',
    'que hace la empresa': 'La empresa se dedica a la construccion de obras civiles, ofreciendo servicios de alta calidad y seguridad.',
    'que eres': 'Soy un bot de chat creado para ayudarte con preguntas y proporcionarte información básica.',
    'como te llamas': 'Me llamo Asistente de FALKRICK Constructora, estoy aqui para ayudarte.',
  };
  const normalizedInput = input.toLowerCase();
  return responses[normalizedInput] || 'No estoy seguro en como responderte, como soy un bot nuevo tengo palabras especificas'
}
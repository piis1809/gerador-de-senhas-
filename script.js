// Seleção dos elementos do DOM
const passwordInput = document.getElementById('password');
const lengthInput = document.getElementById('length');
const lengthVal = document.getElementById('length-val');
const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');

// Conjuntos de caracteres
const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// Atualiza a exibição do tamanho da senha em tempo real
lengthInput.addEventListener('input', () => {
  lengthVal.textContent = lengthInput.value;
});

// Função para gerar a senha aleatória
function generatePassword() {
  const length = parseInt(lengthInput.value);
  let allowedChars = '';
  let password = '';

  if (uppercaseCheck.checked) allowedChars += UPPERCASE_CHARS;
  if (lowercaseCheck.checked) allowedChars += LOWERCASE_CHARS;
  if (numbersCheck.checked) allowedChars += NUMBER_CHARS;
  if (symbolsCheck.checked) allowedChars += SYMBOL_CHARS;

  if (allowedChars === '') {
    alert('Selecione pelo menos uma opção de caracteres!');
    return;
  }

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
  }

  passwordInput.value = password;
}

// Função para copiar para a área de transferência
function copyToClipboard() {
  if (!passwordInput.value) return;

  navigator.clipboard.writeText(passwordInput.value).then(() => {
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Copiado!';
    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1500);
  });
}

// Event Listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Gerar uma senha automaticamente assim que a página é carregada
generatePassword();
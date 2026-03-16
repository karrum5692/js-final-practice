const messageElement = document.getElementById("message");
let messageTimer = null;

export function showMessage(type, text) {
  if (!messageElement) return;

  messageElement.textContent = text;
  messageElement.className = `message ${type}`;
  messageElement.classList.remove("hidden");

  clearTimeout(messageTimer);

  messageTimer = setTimeout(() => {
    hideMessage();
  }, 3000);
}

export function hideMessage() {
  if (!messageElement) return;

  messageElement.textContent = "";
  messageElement.className = "message hidden";
}

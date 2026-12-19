const titleValue = document.getElementById("title");
const authorValue = document.getElementById("author");
const topicValue = document.getElementById("topic");
const formatValue = document.getElementById("format");
const pagesValue = document.getElementById("pages");
const didReadValue = document.getElementById("didRead");

titleValue.addEventListener("input", validateForm);

function validateForm(event) {
  const input = event.currentTarget;
  if (input.validity.valueMissing) {
    input.setCustomValidity("Field can't be blank");
  } else {
    input.setCustomValidity("");
  }
  input.reportValidity();
}

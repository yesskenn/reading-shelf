const titleValue = document.getElementById("title");
const authorValue = document.getElementById("author");
const topicValue = document.getElementById("topic");
const formatValue = document.getElementById("format");
const pagesValue = document.getElementById("pages");
const didReadValue = document.getElementById("didRead");

titleValue.addEventListener("input", validateForm);
titleValue.addEventListener("blur", validateForm);

authorValue.addEventListener("input", validateForm);
authorValue.addEventListener("blur", validateForm);

topicValue.addEventListener("input", validateForm);
topicValue.addEventListener("blur", validateForm);

function validateForm(event) {
  const input = event.currentTarget;
  if (input.validity.valueMissing) {
    input.setCustomValidity("Field CANNOT be blank");
  } else {
    input.setCustomValidity("");
  }
  input.reportValidity();
}

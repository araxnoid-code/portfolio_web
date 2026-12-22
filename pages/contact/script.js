let inputNama = document.getElementById("InputNama");
let emailInput = document.getElementById("EmailInput");
let phoneInput = document.getElementById("phoneInput");
let select = document.getElementById("select");
let textArea = document.getElementById("textArea");
let exampleCheck1 = document.getElementById("exampleCheck1");

let form_sbt = document.getElementById("form-sbt");
let myAlert = document.getElementById("my-alert");
let closeAlert = document.getElementById("close-alert");

const check_empty = () => {
  return (
    inputNama.value == "" ||
    emailInput.value == "" ||
    phoneInput.value == "" ||
    select.value == 0 ||
    textArea.value == "" ||
    !exampleCheck1.checked
  );
};

document.addEventListener("input", (_) => {
  myAlert.classList.remove("d-flex");
  myAlert.classList.add("d-none");
  if (!check_empty()) {
    form_sbt.disabled = false;
  } else {
    form_sbt.disabled = true;
  }
});

form_sbt.addEventListener("click", (e) => {
  e.preventDefault();

  inputNama.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  select.value = 0;
  textArea.value = "";
  exampleCheck1.checked = false;

  myAlert.classList.remove("d-none");
  myAlert.classList.add("d-flex");
});

closeAlert.addEventListener("click", (e) => {
  myAlert.classList.remove("d-flex");
  myAlert.classList.add("d-none");
});

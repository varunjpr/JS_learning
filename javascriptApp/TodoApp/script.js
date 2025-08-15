function addtodo() {
  console.log("e");
  const input = document.getElementsByClassName("todo")[0];
  //   const btn = document.getElementsByClassName("add-btn");
  const value = input.value;
  console.log(input.value);
  if (value == "") {
    return;
  }
  const li = document.createElement("li");
  li.textContent = value;
  document.getElementById("todoList").append(li);
  input.value = "";
}

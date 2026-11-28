
const counters = [];
const counterValues = [];

const counterBox = document.getElementById("counterBox");
const newCounter = document.createElement("counter");
// const counterTemplate = document.getElementById('counterTemplate');

// document.getElementById("addCounter").addEventListener('click', AddCounter);
// document.getElementById("removeCounter").addEventListener('click', RemoveCounter);


function AddCounter()
{
  value = 0;
  number = counters.length;
  labelText = "Tally";
  id = "counter_" + number;

  //counters.push(new counterButton(label, value));
  counterValues.push('0');
  console.log(counters.length);

  var parentBox = document.getElementById("counterBox");
  var box = document.createElement("div");
  box.setAttribute("class", "counter");

  
  var label = document.createElement('input');
  label.type = "text";
  //input.setAttribute("style", "font-size: 25px; width: auto; height: 75px; align-self: center; text-align: center;");
  label.setAttribute("class", "label");
  label.setAttribute('id', 'label');
  label.setAttribute('value', labelText);
  
  var subtractButton = document.createElement('button');
  subtractButton.setAttribute('class', 'counterButton');
  subtractButton.setAttribute("value", "-");
  subtractButton.innerText = "-";
  subtractButton.onclick = function()
  {
    input.value--;
  };

  var input = document.createElement('input');
  input.type = "number";
  //input.setAttribute("style", "font-size: 25px; width: auto; height: 75px; align-self: center; text-align: center;");
  input.setAttribute("class", "numberInput");
  input.setAttribute('id', id);
  input.setAttribute('value', 0);

  var addButton = document.createElement('button');
  addButton.setAttribute("class", "counterButton");
  addButton.setAttribute("value", "+");
  addButton.innerHTML = "+";
  addButton.onclick = function()
  {
    input.value++;
  };

  var removeButton = document.createElement('button');
  removeButton.setAttribute('id', id + "_remove");
  removeButton.onclick = function()  {
    parentBox.removeChild(box);
  };
  removeButton.setAttribute("type", "button");
  removeButton.innerHTML = "Remove";
  
  box.appendChild(label);
  box.appendChild(document.createElement("br"));
  box.appendChild(subtractButton);
  box.appendChild(input);
  box.appendChild(addButton);
  box.appendChild(document.createElement("br"));
  box.appendChild(document.createElement("br"));
  box.appendChild(document.createElement("br"));
  box.appendChild(removeButton);
  box.appendChild(document.createElement("br"));
  box.appendChild(document.createElement("br"));
  parentBox.appendChild(box);


  //document.getElementById("counterBox").appendChild(clonedBox);
  
}

function removeElement(ev) {
  var button = ev.target;
  var field = button.previousSibling;
  var div = button.parentElement;
  div.removeChild(button);
  div.removeChild(field);
}

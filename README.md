# Ex.06 Design of a Standard Calculator
## Date: 8.12.2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calculator.html
<html>
    <head>
        <h3>MADHUSREE G (26019374)</h3>
        <title>CALCULATOR</title>
        <link href="LEO.css" rel="stylesheet">
        <script src="rubby.js"></script>
    </head>
    <body>
        <div class="container">
            <input type="text" id="display" disabled>
            <br><br>

            <button onclick="append('0')">0</button>
            <button onclick="append('2')">2</button>
            <button onclick="append('4')">4</button>
            <button onclick="append('%')">%</button><br>

            <button onclick="append('6')">6</button>
            <button onclick="append('8')">8</button>
            <button onclick="append('1')">1</button>
            <button onclick="append('*')">*</button><br>

            <button onclick="append('3')">3</button>
            <button onclick="append('5')">5</button>
            <button onclick="append('7')">7</button>
            <button onclick="append('-')">-</button><br>

            <button onclick="ALclear()">AC</button> 
            <button onclick="append('9')">9</button>
            <button onclick="append('+')">+</button>
            <button onclick="container()">=</button>
        </div>
      </body>
</html>

LEO.css
.container
{
    width: 180px;
    padding:20px;
    border: 4px solid rgb(147, 219, 217);
    gap: 15px;
    background:linear-gradient(rgb(235, 37, 113),rgb(255, 252, 58),rgb(146, 112, 239));
    border-radius: 5px ;
}
button
{
    border:100% solid black;
    border-radius: 5px;
    padding: 10px;
    font-size: 100%;
    width:40px;
    height:48px;
    box-shadow: 2px 3px black;
}
rubby.js
function append(ch)
{
    var display = document.getElementById("display").value += ch;
}

function container()
{
    var expr=document.getElementById("display").value;
    document.getElementById("display").value=eval(expr);
}

function ALclear()
{
    document.getElementById("display").value = "";
}
```
## OUTPUT:
![alt text](<Screenshot 2026-12-09 212856.png>)
![alt text](<Screenshot 2026-12-09 212920.png>)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.

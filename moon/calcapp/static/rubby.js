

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
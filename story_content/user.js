function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6fwB5GLhdGY":
        Script1();
        break;
      case "5hgYAgvXnbz":
        Script2();
        break;
      case "5vHAjPJV1op":
        Script3();
        break;
      case "66OxyPMWcnP":
        Script4();
        break;
      case "5VAkSEKfhtJ":
        Script5();
        break;
      case "6TKTfFlrHgr":
        Script6();
        break;
  }
}

function Script1()
{
  var clabsPDFWindow=window.open("https://cluelabs.com/stencil/display/widget-pdf-maker-display-loading","clabsPDFWindow"),xhttp=new XMLHttpRequest,targlink="https://cluelabs.com/stencil/display/widget-pdf-maker-display?chart=MTk4N3w0NzA2fDJmOTM3NjBhZGI4YjYzYjlmYzIzMzdlNWUyNjM3NjZl";xhttp.onreadystatechange=function(){if(4==this.readyState&&200==this.status&&""!=this.response){var t=GetPlayer(),e=JSON.parse(xhttp.response),a=document.createElement("form");a.setAttribute("method","post"),a.setAttribute("action",targlink+"&vardata=sent&method=post"),a.setAttribute("target","clabsPDFWindow"),document.body.appendChild(a),e.forEach(function(e,s){(newfield=document.createElement("input")).setAttribute("type","text"),newfield.setAttribute("name",e),newfield.setAttribute("value",btoa(encodeURIComponent(t.GetVar(e)))),a.appendChild(newfield)}),clabsPDFWindow.postMessage("loading","*"),a.submit(),document.body.removeChild(a),t.SetVar("stencilrendered",parseInt(t.GetVar("stencilrendered"))+1)}},xhttp.open("GET",targlink,!0),xhttp.send();

}

function Script2()
{
  let player = GetPlayer();
let date = new Date();
player.SetVar('date', date);
}

function Script3()
{
  var clabsPDFWindow=window.open("https://cluelabs.com/stencil/display/widget-pdf-maker-display-loading","clabsPDFWindow"),xhttp=new XMLHttpRequest,targlink="https://cluelabs.com/stencil/display/widget-pdf-maker-display?chart=MTk4N3w0NzA2fDJmOTM3NjBhZGI4YjYzYjlmYzIzMzdlNWUyNjM3NjZl";xhttp.onreadystatechange=function(){if(4==this.readyState&&200==this.status&&""!=this.response){var t=GetPlayer(),e=JSON.parse(xhttp.response),a=document.createElement("form");a.setAttribute("method","post"),a.setAttribute("action",targlink+"&vardata=sent&method=post"),a.setAttribute("target","clabsPDFWindow"),document.body.appendChild(a),e.forEach(function(e,s){(newfield=document.createElement("input")).setAttribute("type","text"),newfield.setAttribute("name",e),newfield.setAttribute("value",btoa(encodeURIComponent(t.GetVar(e)))),a.appendChild(newfield)}),clabsPDFWindow.postMessage("loading","*"),a.submit(),document.body.removeChild(a),t.SetVar("stencilrendered",parseInt(t.GetVar("stencilrendered"))+1)}},xhttp.open("GET",targlink,!0),xhttp.send();

}

function Script4()
{
  let player = GetPlayer();
let date = new Date();
player.SetVar('date', date);
}

function Script5()
{
  var clabsPDFWindow=window.open("https://cluelabs.com/stencil/display/widget-pdf-maker-display-loading","clabsPDFWindow"),xhttp=new XMLHttpRequest,targlink="https://cluelabs.com/stencil/display/widget-pdf-maker-display?chart=MTk4N3w0NzA2fDJmOTM3NjBhZGI4YjYzYjlmYzIzMzdlNWUyNjM3NjZl";xhttp.onreadystatechange=function(){if(4==this.readyState&&200==this.status&&""!=this.response){var t=GetPlayer(),e=JSON.parse(xhttp.response),a=document.createElement("form");a.setAttribute("method","post"),a.setAttribute("action",targlink+"&vardata=sent&method=post"),a.setAttribute("target","clabsPDFWindow"),document.body.appendChild(a),e.forEach(function(e,s){(newfield=document.createElement("input")).setAttribute("type","text"),newfield.setAttribute("name",e),newfield.setAttribute("value",btoa(encodeURIComponent(t.GetVar(e)))),a.appendChild(newfield)}),clabsPDFWindow.postMessage("loading","*"),a.submit(),document.body.removeChild(a),t.SetVar("stencilrendered",parseInt(t.GetVar("stencilrendered"))+1)}},xhttp.open("GET",targlink,!0),xhttp.send();

}

function Script6()
{
  let player = GetPlayer();
let date = new Date();
player.SetVar('date', date);
}


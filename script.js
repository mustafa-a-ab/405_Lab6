// helpers
function setCookie(name, value){ document.cookie = name+"="+value+";path=/"; }
function getCookie(name){
 let c = document.cookie.split("; ").find(r=>r.startsWith(name+"="));
 return c ? c.split("=")[1] : null;
}
function clearCookie(name){ document.cookie=name+"=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/"; }

// state
let likes = parseInt(getCookie("likes")||0);
let dislikes = parseInt(getCookie("dislikes")||0);
let comment = getCookie("comment")||"";

document.getElementById("likeCount").textContent = likes;
document.getElementById("dislikeCount").textContent = dislikes;
if(comment) document.getElementById("commentsArea").innerHTML="<p>"+comment+"</p>";

document.getElementById("likeBtn").onclick=function(){
 if(getCookie("voted")) return;
 likes++;
 setCookie("likes",likes);
 setCookie("voted","1");
 document.getElementById("likeCount").textContent=likes;
}

document.getElementById("dislikeBtn").onclick=function(){
 if(getCookie("voted")) return;
 dislikes++;
 setCookie("dislikes",dislikes);
 setCookie("voted","1");
 document.getElementById("dislikeCount").textContent=dislikes;
}

document.getElementById("commentSubmit").onclick=function(){
 if(getCookie("commented")) return;
 let t=document.getElementById("commentInput").value.trim();
 if(!t) return;
 setCookie("comment",t);
 setCookie("commented","1");
 document.getElementById("commentsArea").innerHTML="<p>"+t+"</p>";
 document.getElementById("commentInput").value="";
}

document.getElementById("reset").onclick=function(){
 ["likes","dislikes","voted","comment","commented"].forEach(clearCookie);
 likes=0;dislikes=0;
 document.getElementById("likeCount").textContent=0;
 document.getElementById("dislikeCount").textContent=0;
 document.getElementById("commentsArea").textContent="";
 
}

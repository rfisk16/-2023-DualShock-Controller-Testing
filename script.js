    var pos = 0;
    var lft = 0;
    window.addEventListener("gamepadconnected",(event) => {
      handleConnectDisconnect(event,true);
    });
    
    window.addEventListener("gamepaddisconnected",(event) => {
      handleConnectDisconnect(event,false);
      document.getElementById("test").innerHTML = "disconnected";
    });
    function handleConnectDisconnect(event,connected) {
      var gp = navigator.getGamepads()[0];
      document.getElementById("test").innerHTML = "connected";
      createDivs();
      loop();
    }
    function loop(){
      randomBarrier();
      var gp = navigator.getGamepads()[0];
      const btnList = ["btn0","btn1","btn2","btn3","btn4","btn5","btn6","btn7","btn8","btn9","btn10","btn11","btn12","btn13","btn14","btn15","btn16"];
      for (var i = 0; i<gp.buttons.length; i++) {
        var answer = gp.buttons[i].value;
        if (i === 6 || i === 7) {
          answer = answer.toFixed(2); 
        }
        if (answer > 0 || answer === "true"){
          document.getElementById(btnList[i]).innerHTML = "b" + i + " " + answer; 
        }
        else {
          document.getElementById(btnList[i]).innerHTML = ""; 
        }
        if (i === 0 && answer===1) {
          pos++;
          if (pos > 350){
            pos = 350;
          }
          else {
            document.getElementById("smallBox").style.top = pos + "px";
          }
        }
        else if (i === 1 && answer === 1) {
          lft++;
          if (lft > 350){
            lft = 350;
          }
          else {
            document.getElementById("smallBox").style.left = lft + "px";
          }
        }
        else if (i === 2 && answer===1) {
          lft--;
          if (lft < 0){
            lft = 0;
          }
          else {
            document.getElementById("smallBox").style.left = lft + "px";
          }
        }
        else if (i === 3 && answer === 1) {
          pos--;
          if (pos < 0){
            pos = 0;
          }
          else {
            document.getElementById("smallBox").style.top = pos + "px";
          }
        }
      }
      requestAnimationFrame(loop);
    }
    var barrierX = [];
    var barrierY = [];
    var rgb1 = [];
    var rgb2 = [];
    var rgb3 = [];
    var lst = [];
    var times = 0;
    barrierLst = ["barrier","barrier2","barrier2","barrier3","barrier4","barrier5","barrier6","barrier7","barrier8","barrier9"];
    //barrierLstId = [barrier,barrier1,barrier2,barrier3,barrier4,barrier5,barrier6,barrier7,barrier8,barrier9];
    function createDivs(){
      for(var i = 0; i<2; i++){
        var barrierXtra = barrierLst[i];
        barrierTst = document.createElement("div");
        //barrier.innerText = "Yay";
        document.body.appendChild(barrierTst);
        barrierTst.setAttribute("id",barrierXtra);
        //var txt = document.getElementById("here");
        //lst.push(barrier);
      }
      generateRandomBarriers("barrier", "barrier2");
      //var idName = document.getElementsByTagName("div")[4].id;
      //document.getElementById("test").innerHTML = idName;
    }
    function generateRandomBarriers(id1,id2) {
      if(times<2) {
        for (i = 0; i<2; i++) {
          //document.getElementById("test").innerHTML = times;
          barrierX.push(Math.floor(Math.random() * 401));
          barrierY.push(Math.floor(Math.random() * 401));
          rgb1.push(Math.floor(Math.random()*256));
          rgb2.push(Math.floor(Math.random()*256));
          rgb3.push(Math.floor(Math.random()*256));
          times++;
        }
      }
      var barrier;
      for (var i = 0; i<2; i++) {
        if (i===0) {
          barrier = document.getElementById(id1); 
        }
        else {
          barrier = document.getElementById(id2);
        }
        barrier.style.top = barrierX[i] + "px";
        barrier.style.left = barrierY[i] + "px";
        barrier.style.backgroundColor = 'rgb(' + rgb1[i] + ', ' + rgb2[i] + ', ' + rgb3[i] + ')';
      }
    }
    function randomBarrier() {
      /*var barrier;
      for (var i = 0; i<2; i++) {
        //document.getElementById("test").innerHTML = barrierX[1] + " " + barrierY[1];
        if (i===0) {
          barrier = document.getElementById(id1); 
        }
        else {
          barrier = document.getElementById(id2);
        }
        barrier.style.top = barrierX[i] + "px";
        barrier.style.left = barrierY[i] + "px";
        barrier.style.backgroundColor = 'rgb(' + rgb1[i] + ', ' + rgb2[i] + ', ' + rgb3[i] + ')';*/
        //document.getElementById("test").innerHTML = barrierX[1] + " " + barrierY[1];
        document.getElementById("test").innerHTML = barrier.style.top + " " + barrier.style.left + " " + pos + " " + lft;
        checkRandomBarrier(barrierX[0],barrierY[0]);
        checkRandomBarrier(barrierX[1],barrierY[1]);
      //}
      /*var barrier = document.getElementById(id1); 
      barrier.style.top = barrierX[0] + "px";
      barrier.style.left = barrierY[0] + "px";
      barrier.style.backgroundColor = 'rgb(' + rgb1[0] + ', ' + rgb2[0] + ', ' + rgb3[0] + ')';
      checkRandomBarrier(barrierX[0],barrierY[0]);
      var barrier_2 = document.getElementById(id2); 
      barrier_2.style.top = barrierX[1] + "px";
      barrier_2.style.left = barrierY[1] + "px";
      barrier_2.style.backgroundColor = 'rgb(' + rgb1[1] + ', ' + rgb2[1] + ', ' + rgb3[1] + ')';
      checkRandomBarrier(barrierX[1],barrierY[1]);*/
    }
    function checkRandomBarrier(barrierX,barrierY) {
      var barrierX2 = barrierX;
      var barrierY2 = barrierY;
      var coordsTop = [];
      for (var i = 0; i<20; i++) {
        coordsTop.push(barrierX2+i);
      }
      coordsTop.push(barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20,barrierX2+20);
      for (i = 20; i>0; i--) {
        coordsTop.push(barrierX2+i);
      }
      coordsTop.push(barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2,barrierX2);
      var coordsLft = [];
      coordsLft.push(barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2,barrierY2);
      for (i = 0; i<20; i++) {
        coordsLft.push(barrierY2+i);
      }
      coordsLft.push(barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20,barrierY2+20);
      for (i = 20; i>0;i--) {
        coordsLft.push(barrierY2+i);
      }
      var bigBoxTop = [pos, pos+20, pos+40, pos+50, pos+50, pos+50, pos+50, pos+30, pos+10, pos,    pos,    pos];
      var bigBoxLft = [lft, lft,    lft,    lft,    lft+20, lft+40, lft+50, lft+50, lft+50, lft+50, lft+30, lft+10];
      for (i = 0; i<coordsTop.length; i++) {
        for (var c = 0; c<bigBoxTop.length; c++) {
          if (coordsTop[i] === bigBoxTop[c] && coordsLft[i] === bigBoxLft[c]) {
            pos = 0;
            lft = 0;
            document.getElementById("smallBox").style.top = pos + "px";
            document.getElementById("smallBox").style.left = lft + "px";
            //document.getElementById("test").innerHTML = "OH NO!";
          }
        }
      }
    }
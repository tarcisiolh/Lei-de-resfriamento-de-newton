
function ler(){
    var t0=parseFloat(document.getElementById("t0").value)
    var t1=parseFloat(document.getElementById("t1").value);
    var ta=parseFloat(document.getElementById("ta").value);
    if(t0<=0){
      let result=document.getElementById("acabou");
      result.innerHTML="Valores iguais ou menores que 0 não são aceitos"
        stop;
    }
    else if(t1<=0){
      let result=document.getElementById("acabou");
      result.innerHTML="Valores iguais ou menores que 0 não são aceitos"
        stop;
    }
    else{
        var resultado = (Math.log((36.5-ta)/(t0-ta)))/(Math.log((t1-ta)/(t0-ta)));
        let result=document.getElementById("acabou");
        result.innerHTML="Morto há "+Math.round(-resultado * 100) / 100+" horas antes da perícia chegar ("+Math.round((Math.round(-resultado * 100) / 100)*60)+" minutos)";
        var xValues = [];
        var yValues = [];
      for(let t=0; t<=25;t++){
        var k = Math.log((t1-ta)/(t0-ta));
      var y=ta+(t0-ta)*(Math.E**(k*t));
      xValues.push(t);
      yValues.push(y);
          } 
          console.log(k);
          console.log(resultado);
          console.log((Math.round(-resultado * 100) / 100)*60);
          document.getElementById("a").innerHTML = '&nbsp;';
document.getElementById("a").innerHTML = '<canvas id="myChart"style="width:100%;max-width:700px"></canvas>';
          chartObj= new Chart("myChart", {
            type: "line",
            data: {
              labels: xValues,
              datasets: [{
                fill: false,
                lineTension: 0,
                backgroundColor: "rgba(0,0,255,1.0)",
                borderColor: "rgba(0,0,255,0.1)",
                data: yValues
              }]
            },
            options: {
              legend: {display: false},
              scales: {
                yAxes: [{ticks: {min: (ta-2), max:(t0+2)}}],
              }
            }
          })
        }
}
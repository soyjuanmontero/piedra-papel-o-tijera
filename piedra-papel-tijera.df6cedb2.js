let e;function t(e){return e&&e.__esModule?e.default:e}var i={};i=import.meta.resolve("lcS8G");var n={};n=import.meta.resolve("QphNf");var o={};o=import.meta.resolve("jEbsN");let r={papel:t(i),piedra:t(n),tijera:t(o)},a={papel:t(i),piedra:t(n),tijera:t(o)},s={piedra:"tijera",papel:"piedra",tijera:"papel"},l=localStorage.getItem("state"),c={data:l?JSON.parse(l):{playerMove:"",computerMove:"",score:{player:0,computer:0}},listener:[],getState(){return this.data},setState(e){for(let t of(this.data={...this.data,...e},localStorage.setItem("state",JSON.stringify(this.data)),this.listener))t()},subscribe(e){return this.listener.push(e),()=>{this.listener=this.listener.filter(t=>t!==e)}},computerSelection(){let e=["piedra","papel","tijera"];return e[Math.floor(Math.random()*e.length)]},whoWins:(e,t)=>e===t?"draw":s[t]===e?"win":"lose",move(e){let t=this.computerSelection(),i=this.whoWins(t,e),n={...this.data.score};"win"===i&&n.player++,"lose"===i&&n.computer++,this.setState({playerMove:e,computerMove:t,score:n})}},d=[{pathRegex:/^\/$/,render:({goTo:e})=>{var t;let i,n,o;return t={goTo:e},i=document.createElement("div"),(n=document.createElement("style")).innerHTML=`

    .container{
    overflow-y: hidden;
    
    
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
width: 375px;
    margin: 0 auto;
    


    
    height: 100vh;
    
}
    .welcome-title{
    width: 288px;
  
  
    
    margin: 0 auto;
    
}


    .welcome-title h1{
        text-align: center;
        font-size: 80px;
        font-weight: 700;
        
    margin: 0;
    color: var(--color-title);

}
.welcome-button{
margin: 0 auto;
    width: 322px;
}
    
    `,i.classList.add("container"),i.innerHTML=`
    <div class="welcome-title">
        <h1 >
                Piedra Papel o 
                
                Tijera
        </h1>
        </div>
        <div class="welcome-button">
        <button-primary textContent="Empezar" id="button-welcome"></button-primary> 
        </div>


        <rock-papers></rock-papers>
        
    
    `,o=i.querySelector("#button-welcome"),o?.addEventListener("click",e=>{e.preventDefault(),t.goTo("/step-1")}),i.appendChild(n),{element:i}}},{pathRegex:/^\/step-1$/,render:({goTo:e})=>{var t;let i,n,o;return t={goTo:e},i=document.createElement("div"),(n=document.createElement("style")).innerHTML=`

    .container{
    
    
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
width: 375px;
    margin: 0 auto;
    
    
    
    height: 100vh;

    .step-1-title{
text-align: center;
    
}
.step-1-title h1{
    margin: 0;
   
    font-weight: 600;
    font-size: 40px;
}
    `,i.classList.add("container"),i.innerHTML=`
    <div class="step-1-title">
        <h1 >
                Presion\xe1 jugar
y eleg\xed: piedra, papel o tijera antes de que pasen los 3 segundos.
        </h1>
        </div>
        <div class="welcome-button">
        <button-primary textContent="Jugar" id="button-step-1"></button-primary> 
        </div>


        <rock-papers modifications="page-1"></rock-papers>
        
    
    `,o=i.querySelector("#button-step-1"),o?.addEventListener("click",e=>{e.preventDefault(),t.goTo("/play")}),i.appendChild(n),{element:i}}},{pathRegex:/^\/play$/,render:({goTo:e})=>{var t;let i,n,o,r,a,s,l;return t={goTo:e},i=document.createElement("div"),(n=document.createElement("style")).innerHTML=`
       .container{
    
    
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
width: 375px;
    margin: 0 auto;
    


    
    height: 100vh;
    
}
    .counter{
    margin:0 auto;}

    .hidden { display: none; }
    
    `,i.classList.add("container"),o=null,r=null,i.innerHTML=`
        <counter-img class="counter" id="counter"></counter-img>

        <rock-papers modifications='page-1' interactive id="rps"></rock-papers>
        
    
    `,a=i.querySelector("#rps"),s=i.querySelector("#counter"),l=!1,a?.addEventListener("select-users",e=>{l=!0,s?.classList.add("hidden"),c.move(e.detail.choice),o=setTimeout(()=>{t.goTo("/move")},2e3)}),s?.addEventListener("time-out",e=>{if(l)return;let i=c.computerSelection();c.move(i),r=setTimeout(()=>{t.goTo("/move")},1e3)}),i.appendChild(n),{element:i,onDestroy:()=>{o&&clearTimeout(o),r&&clearTimeout(r)}}}},{pathRegex:/^\/move$/,render:({goTo:e})=>{var t;let i,n,o,r;return t={goTo:e},(i=document.createElement("div")).classList.add("container"),(n=document.createElement("style")).innerHTML=`
       .container{
    
    
    
width: 375px;
   


    
    height: 100vh;
    
}
   
    
    `,o=setTimeout(()=>{let e=c.getState();e.computerMove===e.playerMove?t.goTo("/step-1"):t.goTo("/result")},2e3),r=c.getState(),i.innerHTML=`
        <rock-papers modifications='versus' player=${r.playerMove} computer=${r.computerMove} ></rock-papers>
    
    `,i.appendChild(n),{element:i,onDestroy:()=>{clearTimeout(o)}}}},{pathRegex:/^\/result$/,render:({goTo:e})=>{var t;let i,n,o,r,a;return t={goTo:e},(i=document.createElement("div")).classList.add("container"),(n=document.createElement("style")).innerHTML=`

    .container{
   
    height:100vh;

   padding: 36px 20px;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    background-color:#888949E5;
    
}
  
.container-boton{
 width:375px;}

.star{
margin-bottom:11px;
}
.score{
margin-bottom:21px;
}
.lose{
background-color:#894949E5}
    
    `,o=c.getState(),r=c.whoWins(o.computerMove,o.playerMove),i.classList.remove("lose"),"lose"===r&&i.classList.add("lose"),i.innerHTML=`
        <result-star class="star" result="${r}"></result-star>
        <score-el class="score" computer="${o.score.computer}" player="${o.score.player}"></score-el>
        <div class="container-boton">
        <button-primary textContent='Volver a Jugar' id="button"></button-primary>
        </div>
        
        
        `,i.appendChild(n),a=i.querySelector("#button"),a?.addEventListener("click",e=>{t.goTo("/step-1")}),{element:i}}}],p=null;function h(e){let t=window.location.hostname.includes("github.io"),i=e;if(t){let t=window.location.pathname.split("/")[1];t&&!e.startsWith(`/${t}`)&&(i=`/${t}${e.startsWith("/")?e:"/"+e}`)}window.history.pushState({},"",i),u()}function u(){if(!p)return;let t=function(){let e=window.location.pathname;if(window.location.hostname.includes("github.io")){let t=e.split("/")[1];t&&(e=e.replace(RegExp(`^\\/${t}`),""))}return""===e||"/"===e?"/":e.endsWith("/")?e.slice(0,-1):e}(),i=d.find(e=>e.pathRegex.test(t));if(i){e&&(e(),e=void 0);let t=i.render({goTo:h});p.innerHTML="",p.appendChild(t.element),e=t.onDestroy}else console.warn(`El path limpio '${t}' no coincide con ninguna ruta.`)}class m extends HTMLElement{constructor(){super(),this.shadow=this.attachShadow({mode:"open"})}connectedCallback(){this.render()}render(){let e=document.createElement("div"),t=document.createElement("style"),i=this.getAttribute("textContent");t.innerHTML=`
        
   
        .button-primary{
        font-family:"Odibee Sans", sans-serif;
        font-size:45px;
        color:var(--color-text-boton);
        border:10px solid  var(--color-border-boton);
        border-radius:10px;
        background-color:var(--background-boton);
        height:87px;
        cursor:pointer;
        width:100%;
        }
      

        `,e.innerHTML=` 
        
      <button class="button-primary">${i}</button>
         
        `,this.shadow.appendChild(e),this.shadow.appendChild(t)}}customElements.define("button-primary",m);class g extends HTMLElement{constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.div=document.createElement("div"),this.styleEl=document.createElement("style"),this.shadow.appendChild(this.div),this.shadow.appendChild(this.styleEl)}connectedCallback(){this.render();let e=this.shadow.querySelector(".container"),t=this.hasAttribute("interactive");e&&t&&this.chooseOne(e)}chooseOne(e){e?.addEventListener("click",t=>{if(this.hasAttribute("disabled"))return;let i=t.target.closest("img");if(!i)return;this.setAttribute("disabled","true"),e.querySelectorAll("img").forEach(e=>{e===i?e.classList.add("win"):e.classList.add("lose")});let n=new CustomEvent("select-users",{detail:{choice:i.getAttribute("alt")},bubbles:!0});this.dispatchEvent(n)})}render(){let e=this.getAttribute("modifications")??"welcome",r=this.getAttribute("computer"),s=this.getAttribute("player"),l=a[r]||"",c=a[s]||"";this.styleEl.innerHTML=`

        .div {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 184px; /* Altura exacta visible que quieres mostrar (233px - 49px) */
    overflow: hidden;
}

      
.container {
   position: absolute;
    bottom: -49px;
    left: 0;
    width: 100%;
    
    
    z-index: 999;
    display:flex;
    justify-content:center;
    
   
}

.container.welcome{
  
    gap:46px;
  
  }
   .welcome{
    height:131px;
  }
    .container.page-1 img{
        height:233px;}


.container img {
    

    height: auto; /* Mantiene la proporci\xf3n para que no se deformen */
    object-fit: cover; /* Recorta la imagen autom\xe1ticamente si no encaja en el espacio */


 
  transition: transform 0.3s ease, opacity 0.3s ease;
  transform: translateY(0); /* Estado inicial normal */
}


.container img.win {

  transform: translateY(-45px); /* Sube de forma n\xedtida */
  opacity: 1;
}


.container img.lose {
  transform: translateY(0); 
  opacity: 0.4;
}

    
        .up{
          transform: scaleY(-1);
      
            height:331px;
             position: fixed;
            top:-70px;
             width:100%;
             display:flex;
             justify-content:center;
          
          
          }
        
.down {
transform: scaleY(1);
  position: fixed;
  bottom: -70px; 
  height:331px;
  width: 100%;
  display: flex;
  justify-content: center;

}
        

          
 
 


        `,("welcome"===e||"page-1"===e)&&(this.div.innerHTML=`
    
            <div class="container ${e}">
            
            <img src="${t(n)}"  alt="piedra">
    
            <img src="${t(i)}" alt="papel">
            <img src="${t(o)}" alt="tijera">
        </div>
             
            `),"versus"===e&&(this.div.classList.add("div"),this.div.innerHTML=`

        
        <div class="up">
        
        <img src="${l}"  alt="${r}">
        </div>

          <div class="down">
        
        <img src="${c}"  alt="${s}">
        </div>
        

       
    
         
        `)}}customElements.define("rock-papers",g);class v extends HTMLElement{constructor(){super(),this.shadow=this.attachShadow({mode:"open"})}connectedCallback(){this.render()}render(){let e=document.createElement("div"),t=document.createElement("style"),i=this.getAttribute("computer"),n=this.getAttribute("player"),o=r[i]||"",a=r[n]||"";t.innerHTML=`
     
        
        .up{
          transform: scaleY(-1);
      
            height:331px;
             position: fixed;
            top:-70px;
             width:100%;
             display:flex;
             justify-content:center;
          
          
          }
        
.down {
transform: scaleY(1);
  position: fixed;
  bottom: -70px; 
  height:331px;
  width: 100%;
  display: flex;
  justify-content: center;

}
  
        

          
 
 


        `,e.innerHTML=`

        
        <div class="up">
        
        <img src="${o}"  alt="${i}">
        </div>

          <div class="down">
        
        <img src="${a}"  alt="${n}">
        </div>
        

       
    
         
        `,this.shadow.appendChild(e),this.shadow.appendChild(t)}}customElements.define("confrontation-el",v);class f extends HTMLElement{constructor(){super(),this.shadow=this.attachShadow({mode:"open"})}connectedCallback(){this.render()}render(){let e=document.createElement("div"),t=document.createElement("style"),i=this.getAttribute("result")??"win";t.innerHTML=`
         :host {
          display: inline-block;
          
          --color-fondo: var(--color-win);
          
        }
        
           :host([result="lose"]) {
              --color-fondo: var(--color-lose);
            }
         

        `,e.classList.add("container"),e.innerHTML=`
        <svg id="star" width="254" height="260" viewBox="0 0 362 362" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M205.807 61.832L207.368 62.6826L209.116 62.3555L319.994 41.6543L299.293 152.533L298.967 154.28L299.817 155.842L353.768 254.896L241.92 269.472L240.156 269.702L238.935 270.993L161.399 352.912L112.975 251.043L112.212 249.438L110.605 248.674L8.73535 200.248L90.6553 122.714L91.9473 121.492L92.1768 119.729L106.752 7.87988L205.807 61.832Z" fill="var(--color-fondo)" stroke="black" stroke-width="10"/>
  <text 
    x="181" 
    y="181" 
    text-anchor="middle" 
    dominant-baseline="central"
    style="font-family: sans-serif; font-size: 45px; fill:white; font-weight: bold;">
    ${({win:"Ganaste",lose:"Perdiste"})[i]}
  </text>
</svg>
        
         
        `,e.querySelector("#star"),this.shadow.appendChild(e),this.shadow.appendChild(t)}}customElements.define("result-star",f);class x extends HTMLElement{constructor(){super(),this.shadow=this.attachShadow({mode:"open"}),this.div=document.createElement("div"),this.perimeter=2*Math.PI*40,this.initialValue=3,this.currentTime=this.initialValue}connectedCallback(){this.render(),this.starCounter()}disconnectedCallback(){this.interval&&(clearInterval(this.interval),console.log("El contador se eliminó de la pantalla. Intervalo frenado con éxito."))}starCounter(){let e=this.div.querySelector(".mi-circle"),t=this.div.querySelector(".number");this.interval=setInterval(()=>{this.currentTime--,t&&(t.textContent=this.currentTime.toString());let i=(this.initialValue-this.currentTime)/this.initialValue,n=this.perimeter*i;if(e&&(e.style.strokeDashoffset=n),0===this.currentTime){clearInterval(this.interval);let e=new CustomEvent("time-out",{bubbles:!0});this.dispatchEvent(e)}},1e3)}render(){let e=document.createElement("style");e.innerHTML=`
        
.mi-circle {
  fill: transparent; /* El centro del c\xedrculo queda transparente */
  stroke: black;      /* El color del borde es negro */
  stroke-width: 8;    /* Grosor del borde (aj\xfastalo si lo ves muy gordo o flaco) */
  stroke-dasharray: ${this.perimeter};
  stroke-dashoffset: 0;
   /* NUEVA L\xcdNEA: Rotar para que empiece desde arriba */
  transform: rotate(-90deg);
  
  /* IMPORTANTE: Le dice al navegador que gire el c\xedrculo sobre su propio centro */
  transform-origin: 50px 50px;
   /* Duraci\xf3n de 1 segundo de forma lineal (constante) */
  transition: stroke-dashoffset 1s linear;
}
  .number {
         
          font-size: 1.5rem;
          font-weight: bold;
          fill:black;
        }
      

        `,this.div.innerHTML=` 
        
        <div >
         <svg viewBox="0 0 100 100" width="243" height="243">
  <circle cx="50" cy="50" r="40" class="mi-circle" />
  <text x="50" y="50" text-anchor="middle" dominant-baseline="central" class="number">
  ${this.initialValue}
  </text>
  </svg>
      </div>
        `,this.shadow.appendChild(this.div),this.shadow.appendChild(e)}}customElements.define("counter-img",x);class w extends HTMLElement{constructor(){super(),this.shadow=this.attachShadow({mode:"open"})}connectedCallback(){this.render()}render(){let e=document.createElement("div"),t=document.createElement("style"),i=this.getAttribute("computer")??"0",n=this.getAttribute("player")??"0";t.innerHTML=`

      .container{
      width:259px;
      
      border:10px solid #000000;
      background-color:#FFFFFF;
      text-align:center;
        padding:10px 30px 0 0;
        display:flex;
        flex-direction:column;
      
        justify-content:center;
        
        }
        .container h1,p{
            font-weight:400;
       font-size:55px;
      margin:0;
        
      }
      .container h1{
      margin-bottom:13px;}
      
      .score{
        text-align:end;
        }
        .score p{
            font-size:45px;
        
      }  


        `,e.classList.add("container"),e.innerHTML=`
        <h1>Score</h1>
        <div class="score">
        <p>Tu:<span class="fact">${n}</span></p>
        <p>Maquina:<span class="fact">${i}</span></p>
        
        </div>
         
        `,this.shadow.appendChild(e),this.shadow.appendChild(t)}}customElements.define("score-el",w);let b=document.querySelector(".app");b&&(p=b,u());
//# sourceMappingURL=piedra-papel-tijera.df6cedb2.js.map

/* RabirubiaWeather V128 custom element. Publish alongside the versioned HTML. */
(() => {
 const tag='rw-marine-console';
 if(customElements.get(tag))return;
 const page='https://rabirubiatech.github.io/RW2027/RabirubiaWeather_Marine_Console_V128_Wix_Auto_Height.html';
 const origin=new URL(page).origin;
 class RWMarineConsole extends HTMLElement {
  connectedCallback(){
   if(this.frame)return;
   this.token=Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join('-');
   Object.assign(this.style,{display:'block',width:'100%',height:'700px',minHeight:'0',boxSizing:'border-box',overflow:'hidden'});
   const frame=this.frame=document.createElement('iframe');frame.title='RabirubiaWeather Marine Console';
   Object.assign(frame.style,{display:'block',width:'100%',height:'700px',border:'0',background:'#0a1c2e'});
   frame.setAttribute('allow','clipboard-write; web-share; fullscreen');frame.allowFullscreen=true;
   const url=new URL(page),params=new URLSearchParams(location.search);for(const k of ['rwView','rwLoc','rwRegion'])if(params.has(k))url.searchParams.set(k,params.get(k));
   this.send=()=>frame.contentWindow?.postMessage({type:'RW_HOST_V128',token:this.token,viewport:window.visualViewport?.height||window.innerHeight},origin);
   this.receive=e=>{if(e.origin!==origin||e.source!==frame.contentWindow||e.data?.type!=='RW_HEIGHT_V128'||e.data.token!==this.token)return;
    const h=e.data.height;if(!Number.isFinite(h)||h<100||h>60000)return;
    frame.style.height=this.style.height=Math.ceil(h)+'px';
    if(this.lastMode&&e.data.navigate){requestAnimationFrame(()=>this.scrollIntoView({block:'start',behavior:'instant'}));}
    this.lastMode=e.data.mode;
   };
   window.addEventListener('message',this.receive);window.addEventListener('resize',this.send);window.visualViewport?.addEventListener('resize',this.send);
   frame.addEventListener('load',this.send);this.append(frame);frame.src=url.href;
  }
  disconnectedCallback(){window.removeEventListener('message',this.receive);window.removeEventListener('resize',this.send);window.visualViewport?.removeEventListener('resize',this.send);this.frame?.remove();this.frame=null;this.lastMode=null;}
 }
 customElements.define(tag,RWMarineConsole);
})();

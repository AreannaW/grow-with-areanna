// Shop sounds, made in the browser: wind, door bell and an original lofi loop. No recordings.
const SND=(()=>{let ac,master,noise,wind,windGain,timer,next=0,step=0,on=false;const subs=[];
 const tell=()=>subs.forEach(f=>f(on));
 function init(){if(ac)return true;const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;ac=new C();
  master=ac.createGain();master.gain.value=.9;const comp=ac.createDynamicsCompressor();master.connect(comp).connect(ac.destination);
  noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);const d=noise.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+(Math.random()*2-1)*.08)*.97;d[i]=l*2.2+(Math.random()*2-1)*.12}return true}
 const env=(g,t,peak,a,r)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+r)};
 function hiss(t,dur,type,freq,peak,a=.003){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;f.type=type;f.frequency.value=freq;env(g,t,peak,a,dur);s.connect(f).connect(g).connect(master);s.start(t,Math.random()*2);s.stop(t+a+dur+.05)}
 function tone(t,freq,type,peak,a,r,cut){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);env(g,t,peak,a,r);if(cut){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=cut;o.connect(f).connect(g)}else o.connect(g);g.connect(master);o.start(t);o.stop(t+a+r+.05);return o}
 function startWind(){if(wind)return;const t=ac.currentTime,f=ac.createBiquadFilter(),l=ac.createOscillator(),depth=ac.createGain();wind=ac.createBufferSource();wind.buffer=noise;wind.loop=true;f.type='bandpass';f.frequency.value=650;f.Q.value=.45;
  l.frequency.value=.16;depth.gain.value=130;l.connect(depth).connect(f.frequency);windGain=ac.createGain();windGain.gain.setValueAtTime(0,t);windGain.gain.linearRampToValueAtTime(.09,t+1.4);wind.connect(f).connect(windGain).connect(master);wind.start();l.start();wind.lfo=l;wind.band=f}
 function gust(){if(!wind)return;const t=ac.currentTime;windGain.gain.setTargetAtTime(.16,t,.5);wind.band.frequency.setTargetAtTime(820,t,.5)}
 function stopWind(){if(!wind)return;const t=ac.currentTime,w=wind;windGain.gain.cancelScheduledValues(t);windGain.gain.setTargetAtTime(0,t,.45);w.stop(t+2.5);w.lfo.stop(t+2.5);wind=null}
 function ding(){const t=ac.currentTime+.02;[0,.19].forEach((d,i)=>[[1318.5,.11],[2637,.032],[3555,.016]].forEach(([f,v])=>tone(t+d,f*(i?.84:1),'sine',v,.004,1.3)))}
 // lofi: four soft seventh chords, slow drums and vinyl crackle
 const CH=[[174.6,220,261.6,329.6],[164.8,196,246.9,293.7],[146.8,174.6,220,261.6],[130.8,164.8,196,246.9]],BEAT=60/74,EIGHT=BEAT/2;
 function play(i,t){const bar=Math.floor(i/8)%4,k=i%8,c=CH[bar],late=k%2?.045:0;t+=late;
  if(k==0||k==5)c.forEach((f,n)=>{const o=tone(t+n*.018,f,'triangle',k?.035:.065,.03,k?1:2.4,1100);o.detune.value=(n%2?6:-6)});
  if(k==0||k==3)tone(t,c[0]/2,'sine',.2,.02,.7);
  if(k==0||k==5){const o=tone(t,120,'sine',.42,.004,.22);o.frequency.exponentialRampToValueAtTime(45,t+.14)}
  if(k==2||k==6)hiss(t,.16,'bandpass',1800,.2);
  hiss(t,.035,'highpass',7000,k%2?.035:.06);
  if([1,4,6].includes(k)&&(bar+k)%3)tone(t,c[(k+bar)%4]*2,'sine',.05,.01,.6);
  for(let n=0;n<3;n++)hiss(t+Math.random()*EIGHT,.008,'highpass',2500,Math.random()*.09,.001)}
 function schedule(){while(next<ac.currentTime+.6){play(step++,next);next+=EIGHT}}
 function music(v){if(v&&!init())return;if(!ac||v==on){if(v&&ac)ac.resume();return}on=v;
  if(on){ac.resume();master.gain.cancelScheduledValues(ac.currentTime);master.gain.setTargetAtTime(.9,ac.currentTime,.05);next=ac.currentTime+.08;schedule();timer=setInterval(schedule,150)}
  else{clearInterval(timer);stopWind();master.gain.setTargetAtTime(0,ac.currentTime,.08)}tell()}
 document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(on){next=Math.max(next,ac.currentTime+.08);ac.resume()}});
 return{music,playing:()=>on,watch:f=>{subs.push(f);f(on)},
  arrive(){if(!init())return;ac.resume();master.gain.cancelScheduledValues(ac.currentTime);master.gain.setValueAtTime(.9,ac.currentTime);startWind()},
  plop(){if(ac&&on)tone(ac.currentTime,240,'sine',.1,.005,.12)},
  door(){if(ac&&wind){ding();gust()}},inside(){if(!ac||!wind)return;stopWind();music(true)},quiet(){if(ac){stopWind();music(false)}}}})();

// 첫 화면에서 상황을 누르면 물어볼 문장을 복사하고 카톡 채널을 연다. 카톡 채널은 문장을 미리 채워 줄 수 없어 복사로 돕는다.
document.querySelectorAll("[data-say]").forEach(b=>b.addEventListener("click",()=>{
  const t=b.dataset.say,say=document.getElementById("talk-say"),done=ok=>{say.textContent=ok?"문장을 복사했어요. 채팅창에 붙여 넣으세요: "+t:"채팅창에 이렇게 적어 주세요: "+t;};
  const c=navigator.clipboard?navigator.clipboard.writeText(t).then(()=>done(true),()=>done(false)):Promise.resolve(done(false));
  if(window.gtag)gtag("event","ask_situation",{situation:b.innerText.trim()});
  c.then(()=>{});window.open("https://pf.kakao.com/_bYuxiX/chat","_blank","noopener");
}));

// 유심을 사러 나간 손님이 다시 돌아올 수 있게 보고 있던 쪽의 주소를 카톡 같은 앱으로 보낸다. 보내기 창이 없는 브라우저에서는 주소를 복사한다.
document.querySelectorAll("[data-save]").forEach(b=>b.addEventListener("click",async()=>{
  const url=location.origin+location.pathname+"?utm_source=saved_link",say=t=>{b.nextElementSibling.textContent=t;};
  try{
    if(navigator.share){await navigator.share({title:"눈길통신 선불폰 셀프개통",url});return;}
    await navigator.clipboard.writeText(url);say("주소를 복사했어요. 카톡 '나와의 채팅'에 붙여 넣어 두세요.");
  }catch(e){if(e.name!=="AbortError")say("카톡 '나와의 채팅'에 '눈길통신.com'이라고 적어 두세요.");}
}));

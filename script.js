const menuButton=document.querySelector(".menu-btn");
const navLinks=document.querySelector(".nav-links");
if(menuButton&&navLinks){menuButton.addEventListener("click",()=>{navLinks.classList.toggle("open");menuButton.setAttribute("aria-expanded",navLinks.classList.contains("open")?"true":"false")})}

const translations={
  en:{
    home:"Home",sell:"What We Sell",buy:"What We Buy",farm:"Farm Manager",about:"About",contact:"Contact",
    eyebrow:"A digital platform for Kerala agriculture",headline:"Growing Together,<br><span>Building a Greener Kerala.</span>",
    intro:"Agro Kerala brings farmers and buyers together, supports local agricultural businesses, and makes farm management simpler.",
    explore:"Explore Marketplace",sellBtn:"Sell Your Products",farmBtn:"Manage Your Farm",
    servicesEyebrow:"What we do",servicesTitle:"One platform. Many ways to grow.",servicesIntro:"We help strengthen the connection between Kerala's farmers, buyers and agricultural communities.",
    serviceSell:"What We Sell",serviceSellText:"A space for farmers to present their agricultural produce, share available quantities and reach potential buyers.",
    serviceBuy:"What We Buy",serviceBuyText:"A simple way for customers, shops and businesses to discover produce offered by local farmers.",
    serviceFarm:"Farm Management",serviceFarmText:"Useful tools to record crops, plan farm activities and keep track of farming expenses.",
    learn:"Learn more →",missionTitle:"Our mission",missionText:"To support Kerala's agricultural community through accessible technology, direct connections and practical digital tools.",
    local:"Rooted in Kerala",localText:"Designed around the needs of local farmers and buyers."
  },
  ml:{
    home:"ഹോം",sell:"ഞങ്ങൾ വിൽക്കുന്നത്",buy:"ഞങ്ങൾ വാങ്ങുന്നത്",farm:"കൃഷി മാനേജർ",about:"ഞങ്ങളെക്കുറിച്ച്",contact:"ബന്ധപ്പെടുക",
    eyebrow:"കേരളത്തിലെ കൃഷിക്കായുള്ള ഡിജിറ്റൽ പ്ലാറ്റ്ഫോം",headline:"ഒരുമിച്ച് വളരാം,<br><span>ഹരിത കേരളം പടുത്തുയർത്താം.</span>",
    intro:"കർഷകരെയും വാങ്ങുന്നവരെയും ബന്ധിപ്പിക്കുകയും പ്രാദേശിക കാർഷിക സംരംഭങ്ങളെ പിന്തുണയ്ക്കുകയും കൃഷി മാനേജ്മെന്റ് ലളിതമാക്കുകയും ചെയ്യുന്നു.",
    explore:"മാർക്കറ്റ് കാണുക",sellBtn:"ഉൽപ്പന്നങ്ങൾ വിൽക്കുക",farmBtn:"കൃഷി നിയന്ത്രിക്കുക",
    servicesEyebrow:"ഞങ്ങൾ എന്ത് ചെയ്യുന്നു",servicesTitle:"ഒരു പ്ലാറ്റ്ഫോം. വളരാൻ നിരവധി വഴികൾ.",servicesIntro:"കേരളത്തിലെ കർഷകർ, വാങ്ങുന്നവർ, കാർഷിക സമൂഹങ്ങൾ എന്നിവരെ കൂടുതൽ ബന്ധിപ്പിക്കാൻ ഞങ്ങൾ സഹായിക്കുന്നു.",
    serviceSell:"ഞങ്ങൾ വിൽക്കുന്നത്",serviceSellText:"കർഷകർക്ക് കാർഷിക ഉൽപ്പന്നങ്ങൾ പരിചയപ്പെടുത്താനും ലഭ്യമായ അളവ് പങ്കിടാനും വാങ്ങുന്നവരിലേക്ക് എത്താനും ഒരു ഇടം.",
    serviceBuy:"ഞങ്ങൾ വാങ്ങുന്നത്",serviceBuyText:"പ്രാദേശിക കർഷകർ നൽകുന്ന ഉൽപ്പന്നങ്ങൾ ഉപഭോക്താക്കൾക്കും കടകൾക്കും സ്ഥാപനങ്ങൾക്കും കണ്ടെത്താനുള്ള ലളിതമായ മാർഗം.",
    serviceFarm:"കൃഷി മാനേജ്മെന്റ്",serviceFarmText:"വിളകൾ രേഖപ്പെടുത്താനും കൃഷിപ്പണികൾ ആസൂത്രണം ചെയ്യാനും ചെലവുകൾ സൂക്ഷിക്കാനും സഹായിക്കുന്ന ഉപകരണങ്ങൾ.",
    learn:"കൂടുതൽ അറിയുക →",missionTitle:"ഞങ്ങളുടെ ലക്ഷ്യം",missionText:"ലളിതമായ സാങ്കേതികവിദ്യയും നേരിട്ടുള്ള ബന്ധങ്ങളും പ്രായോഗിക ഡിജിറ്റൽ ഉപകരണങ്ങളും വഴി കേരളത്തിലെ കാർഷിക സമൂഹത്തെ പിന്തുണയ്ക്കുക.",
    local:"കേരളത്തിന്റെ മണ്ണിൽ നിന്ന്",localText:"പ്രാദേശിക കർഷകരുടെയും വാങ്ങുന്നവരുടെയും ആവശ്യങ്ങൾ മുൻനിർത്തി രൂപകൽപ്പന ചെയ്തത്."
  }
};
let currentLang="en";
const langButton=document.querySelector("#languageToggle");
function setLanguage(lang){
  currentLang=lang;
  document.documentElement.lang=lang==="ml"?"ml":"en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});
  if(langButton)langButton.textContent=lang==="en"?"മലയാളം":"English";
}
if(langButton){langButton.addEventListener("click",()=>setLanguage(currentLang==="en"?"ml":"en"))}

document.querySelectorAll("[data-demo-form]").forEach(form=>form.addEventListener("submit",e=>{
  e.preventDefault();
  const message=form.querySelector("[data-form-message]");
  if(message)message.textContent="Thank you! This is an interface demo. Form submission will be connected during backend development.";
}));

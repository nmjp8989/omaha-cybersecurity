/* Form delivery, local fallback and non-identifying event adapter. */
(()=>{"use strict";

/* Modal controls work even when the visual film cannot initialize. */
let previousFocus=null;
function openDialog(id){const d=document.getElementById(id);if(!d||d.open)return;previousFocus=document.activeElement;if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","")}
function closeDialog(d){if(typeof d.close==="function")d.close();else{d.removeAttribute("open");previousFocus?.focus()}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-dialog]");if(!b||b.hidden||b.disabled)return;if(b.dataset.plan){document.getElementById("service").value=b.dataset.plan;document.getElementById("quote-status").textContent=""}openDialog(b.dataset.dialog)});
document.querySelectorAll("dialog").forEach(d=>{d.querySelector(".close")?.addEventListener("click",()=>closeDialog(d));d.addEventListener("close",()=>{if(previousFocus&&document.contains(previousFocus)&&previousFocus.getClientRects().length)previousFocus.focus()});d.addEventListener("click",e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(d)}})});
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();

const cfg=window.OMAHA_BUSINESS||{},form=document.getElementById("quote-form");
if(!form)return;
const status=document.getElementById("quote-status"),submit=document.getElementById("quote-submit"),delivery=document.getElementById("quote-delivery"),consent=document.getElementById("quote-consent"),consentWrap=form.querySelector(".quote-consent");
const endpoint=typeof cfg.formspreeEndpoint==="string"&&/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(cfg.formspreeEndpoint)?cfg.formspreeEndpoint:"";
const address=typeof cfg.contactEmail==="string"&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.contactEmail)?cfg.contactEmail:"";
document.querySelectorAll(".business-contact").forEach(a=>{if(address){a.href="mailto:"+address;a.textContent=address;a.hidden=false}});
if(endpoint){form.action=endpoint;submit.hidden=false;consentWrap.hidden=false;consent.required=true;delivery.textContent="Your inquiry will be processed by Formspree and delivered to Omaha for a reply. No purchase is made. A local download is also available."}
function track(name){if(typeof name!=="string"||name.length>100)return;try{if(typeof window.plausible==="function"&&cfg.analyticsEnabled===true)window.plausible(name)}catch(_){}document.dispatchEvent(new CustomEvent("omaha:conversion",{detail:{event:name}}))}
window.OMAHA_TRACK=track;
document.addEventListener("click",e=>{const a=e.target.closest("[data-track]");if(a&&!a.hidden)track(a.dataset.track);const b=e.target.closest('[data-dialog="quote-dialog"]');if(b&&!b.hidden&&!b.disabled)track("Quote Open")});
function saveRequest(){const was=consent.required;consent.required=false;const valid=form.reportValidity();consent.required=was;if(!valid)return;const val=id=>document.getElementById(id).value.trim();const text=["OMAHA CYBERSECURITY - TESTING REQUEST","Name: "+val("contact-name"),"Email: "+val("contact-email"),"Company: "+val("contact-company"),"Service: "+val("service"),"Target: "+(val("target")||"To be discussed"),"Requirements: "+(val("notes")||"To be discussed"),"","Written authorization and scope are required. No booking or purchase is made."].join("\n");const u=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download="omaha-security-request.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);status.textContent="Request downloaded locally. Nothing has been submitted.";track("Quote Download")}
document.getElementById("quote-download").addEventListener("click",saveRequest);
form.addEventListener("submit",async e=>{e.preventDefault();if(!endpoint){status.textContent="Online delivery is unavailable. Download your request instead.";return}if(!form.reportValidity()||!consent.checked||form.querySelector("#quote-trap").value)return;submit.disabled=true;status.textContent="Sending request…";try{const response=await fetch(endpoint,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});if(!response.ok)throw Error("Delivery error");status.textContent="Your request was accepted by the form service. Thank you.";track("Quote Submitted");form.reset()}catch(error){status.textContent="We could not send your request. Please retry or download a local copy.";track("Quote Delivery Failed")}finally{submit.disabled=false}});
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){track("Pricing Reached");observer.disconnect()}},{threshold:.1});const p=document.getElementById("pricing");if(p)observer.observe(p)}
})();

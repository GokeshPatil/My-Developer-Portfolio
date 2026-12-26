const b=document.getElementById('copy');
b.onclick=()=>navigator.clipboard.writeText('patilgokesh04@gmail.com').then(()=>b.textContent='Copied',()=>b.textContent='Select the email above to copy');

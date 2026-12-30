const config=window.KURO_CONFIG;
document.querySelectorAll('[data-ip]').forEach(el=>el.textContent=config.serverAddress);
document.querySelectorAll('[data-discord]').forEach(el=>el.href=config.discordUrl);
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(config.serverAddress);button.textContent='COPIED';}catch(e){const field=document.createElement('textarea');field.value=config.serverAddress;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();const ok=document.execCommand('copy');field.remove();button.textContent=ok?'COPIED':'SELECT ADDRESS';}setTimeout(()=>button.textContent='COPY',2200);}));

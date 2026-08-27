// Casa Verde — lightweight interactivity (no frameworks)
document.addEventListener('DOMContentLoaded',function(){
  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('is-visible'); });
  },{threshold:0.12});
  document.querySelectorAll('.reveal-scroll').forEach(el=>io.observe(el));

  // Tabs
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(t=>t.addEventListener('click',()=>{
    tabs.forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    const target = t.dataset.target;
    document.querySelectorAll('.menu-panel').forEach(p=>p.classList.add('hidden'));
    const panel = document.getElementById(target);
    if(panel) panel.classList.remove('hidden');
  }));

  // Open now logic (simple local time check)
  function checkOpen(){
    const hoursElem = document.getElementById('open-now');
    const holidayToggle = document.getElementById('holiday-toggle');
    const now = new Date();
    const day = now.getDay(); // 0=Sun
    const hours = now.getHours() + now.getMinutes()/60;
    // simple schedule mirrored from markup (24h)
    const schedule = [ [12,21.5],[11.5,22],[11.5,22],[11.5,22],[11.5,23],[11.5,23.5],[12,21.5] ];
    let open=false;
    if(holidayToggle && !holidayToggle.checked){
      open=false;
    } else {
      const s = schedule[day];
      if(s && hours>=s[0] && hours<=s[1]) open=true;
    }
    hoursElem.textContent = open ? 'Open now' : 'Closed now';
    hoursElem.style.color = open ? 'var(--accent-start)' : 'var(--muted)';
  }
  checkOpen(); setInterval(checkOpen,60*1000);

  // Reservation form (backup)
  const form = document.getElementById('reserve-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const name = document.getElementById('r-name').value||'Guest';
      const phone = document.getElementById('r-phone').value||'';
      const date = document.getElementById('r-date').value||'';
      const time = document.getElementById('r-time').value||'';
      const party = document.getElementById('r-party').value||'1';
      const conf = document.getElementById('form-confirmation');

      // Micro-confirmation animation
      conf.textContent = 'Sending request...';
      setTimeout(()=>{
        conf.textContent = `Thanks ${name.split(' ')[0]} — we'll reach out to confirm.`;
        form.reset();
        conf.style.opacity = '1';
        setTimeout(()=>{conf.style.opacity='0'; conf.textContent='';},4000);
      },800);

      // Optionally craft a WhatsApp prefilled message link for the restaurant to follow up
      const wa = `https://wa.me/2348031234567?text=${encodeURIComponent(`Reservation request from ${name} (${phone}) - ${date} ${time} for ${party}`)}`;
      // no automatic redirect; this is a backup form only
    });
  }

  // Year in footer
  const y = new Date().getFullYear(); document.getElementById('year') && (document.getElementById('year').textContent = y);

  // Simple sticky header glass on scroll
  const header = document.getElementById('site-header');
  const hero = document.getElementById('hero');
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(!e.isIntersecting){ header.classList.add('scrolled'); }
      else { header.classList.remove('scrolled'); }
    });
  },{root:null,threshold:0,rootMargin:`-${80}px 0px 0px 0px`});
  if(hero) observer.observe(hero);

});

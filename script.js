(function(){
    const loginBtn = document.getElementById('loginBtn');
    const demoBtn = document.getElementById('demoBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const errorEl = document.getElementById('error');
    const loginSection = document.getElementById('loginSection');
    const dashboardSection = document.getElementById('dashboardSection');
    const heroSection = document.getElementById('heroSection');
    const emailEl = document.getElementById('email');
    const pwEl = document.getElementById('password');
    const rememberEl = document.getElementById('remember');
  
    // Demo credentials (change for your environment)
    const DEMO_EMAIL = 'admin@example.com';
    const DEMO_PASSWORD = 'Admin@123';
  
    function showError(msg){
      errorEl.textContent = msg;
      errorEl.classList.remove('hide');
    }
    function clearError(){
      errorEl.textContent = '';
      errorEl.classList.add('hide');
    }
  
    function showDashboard(){
      loginSection.classList.add('hide');
      heroSection.classList.add('hide');
      dashboardSection.classList.remove('hide');
      // mark sidebar as active
      document.querySelectorAll('.nav a').forEach(a=>a.classList.remove('active'));
      document.querySelector('.nav a[data-section="dashboard"]').classList.add('active');
    }
  
    function showLogin(){
      loginSection.classList.remove('hide');
      heroSection.classList.remove('hide');
      dashboardSection.classList.add('hide');
      clearError();
    }
  
    // simple client-side validation
    loginBtn.addEventListener('click', ()=>{
      clearError();
      const email = (emailEl.value||'').trim();
      const pw = (pwEl.value||'').trim();
  
      if(!email || !pw){
        showError('Please fill in both email and password.');
        return;
      }
  
      // Basic check — IN REAL APPS, DO NOT AUTHENTICATE CLIENT-SIDE.
      if(email.toLowerCase() === DEMO_EMAIL && pw === DEMO_PASSWORD){
        // optionally persist a simple flag if 'remember' checked
        if(rememberEl.checked){
          localStorage.setItem('graders_admin_logged_in','1');
        } else {
          sessionStorage.setItem('graders_admin_logged_in','1');
        }
        showDashboard();
      } else {
        showError('Invalid credentials. Try the demo credentials shown on the left.');
      }
    });
  
    demoBtn.addEventListener('click', ()=>{
      emailEl.value = DEMO_EMAIL;
      pwEl.value = DEMO_PASSWORD;
    });
  
    logoutBtn.addEventListener('click', ()=>{
      localStorage.removeItem('graders_admin_logged_in');
      sessionStorage.removeItem('graders_admin_logged_in');
      showLogin();
    });
  
    // restore session if present
    if(localStorage.getItem('graders_admin_logged_in') || sessionStorage.getItem('graders_admin_logged_in')){
      showDashboard();
    }
  
    // Sidebar navigation (demo only — this toggles the dashboard title)
    document.querySelectorAll('.nav a').forEach(a=>{
      a.addEventListener('click', (e)=>{
        e.preventDefault();
        document.querySelectorAll('.nav a').forEach(x=>x.classList.remove('active'));
        a.classList.add('active');
        const section = a.getAttribute('data-section') || 'dashboard';
        document.getElementById('dashTitle').textContent = section.charAt(0).toUpperCase() + section.slice(1);
        if(!dashboardSection.classList.contains('hide')){
          // could load different content per section — demo keeps the same table
        } else {
          // if not logged in, show login and hint
          showLogin();
          showError('Please login as admin to access ' + section + '.');
        }
      })
    });
  
  })();
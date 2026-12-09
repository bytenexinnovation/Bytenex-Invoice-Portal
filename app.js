/* GitHub Pages demo-only login. Credentials are visible in the downloaded source. */
window.BytenexAuth = {
  login: function(email,password){
    const validEmail = "yp@piebyte.in";
    const validPassword = "admin@123";
    if(email.toLowerCase()===validEmail && password===validPassword){
      sessionStorage.setItem("btxAdminSession","active");
      return true;
    }
    return false;
  },
  requireLogin: function(){
    if(sessionStorage.getItem("btxAdminSession")!=="active"){
      location.replace("login.html");
      return false;
    }
    return true;
  },
  logout: function(){sessionStorage.removeItem("btxAdminSession");}
};
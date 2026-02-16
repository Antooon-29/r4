




const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
    //  <p>Already Have An Account?<a href="#" class="login-link">Login</a></p>
const registerLink = document.querySelector('.register-link');
    //   <p>Don`t Have An Account?<a href="#" class="register-link">Register</a></p>
const btnPopup = document.querySelector('.btnLogin-popup');
            // <button class="btnLogin-popup">login</button>
const iconClose = document.querySelector('.icon-close');
+        // <span class="icon-close"> <ion-icon name="close-circle"></ion-icon></span>



registerLink.addEventListener('click', ()=> {
    wrapper.classList.add('active');
});


loginLink.addEventListener('click', ()=> {
    wrapper.classList.remove('active');
});



btnPopup.addEventListener('click', ()=> {
    wrapper.classList.add('active-popup');
});



iconClose.addEventListener('click', ()=> {
    wrapper.classList.remove('active-popup');
});

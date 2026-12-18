function doClear()
{
    document.MembershipForm.fullname.value = "";
    document.MembershipForm.email.value = "";
    document.MembershipForm.password.value = "";
    document.MembershipForm.age.value = "";
    document.MembershipForm["fitness-goals"].value = "";
    document.MembershipForm["membership-type"][0].checked = false;
    document.MembershipForm["membership-type"][1].checked = false;
    document.MembershipForm["membership-type"][2].checked = false;
    document.MembershipForm["membership-type"][3].checked = false;
    document.MembershipForm["terms-conditions"].checked = false;
    return;
}
function doSubmit()
{
    if (validateText() == false)
    {
        alert("Required information is missing.");
        return;
    }
    if (validateRadio() == false)
    {
        alert("Please select a membership type.");
        return;
    }
    if (document.MembershipForm["terms-conditions"].checked == false)
    {
        alert("Please accept the Terms and Conditions.");
        return;
    }
    alert("Your membership registration has been submitted.");
    doClear();
    return;
}
function validateText()
{
    var fullname = document.MembershipForm.fullname.value;
    if (fullname.length == 0) return false;
    var email = document.MembershipForm.email.value;
    if (email.length == 0) return false;
    var password = document.MembershipForm.password.value;
    if (password.length == 0) return false;
    var age = document.MembershipForm.age.value;
    if (age.length == 0) return false;
    return true;
}
function validateRadio()
{
    if (document.MembershipForm["membership-type"][0].checked) return true;
    if (document.MembershipForm["membership-type"][1].checked) return true;
    if (document.MembershipForm["membership-type"][2].checked) return true;
    if (document.MembershipForm["membership-type"][3].checked) return true;
    return false;
}
function toggleTheme()
{
    if (document.body.classList.contains("dark-theme"))
    {
        setTheme("light");
    }
    else
    {
        setTheme("dark");
    }
    return;
}
function setTheme(theme)
{
    var darkMode = theme == "dark";
    document.body.classList.toggle("dark-theme", darkMode);
    var themeLabel = document.getElementById("theme-label");
    if (themeLabel != null)
    {
        themeLabel.textContent = darkMode ? "Dark" : "Light";
    }
    var buttons = document.querySelectorAll(".theme-toggle");
    buttons.forEach(function(button)
    {
        button.setAttribute("aria-pressed", darkMode);
        var buttonText = button.querySelector("span");
        if (buttonText != null)
        {
            buttonText.textContent = darkMode ? "Light mode" : "Dark mode";
        }
    });
    localStorage.setItem("page-theme", theme);
    return;
}
/* Load Saved Theme */
var savedTheme = localStorage.getItem("page-theme");
if (savedTheme == null)
{
    savedTheme = "dark";
}
setTheme(savedTheme);
var themeButtons = document.querySelectorAll(".theme-toggle, #theme-demo-button");
themeButtons.forEach(function(button)
{
    button.addEventListener("click", toggleTheme);
});
/* Navigation Menu */
var menuButton = document.querySelector(".nav-toggle");
var navigationMenu = document.getElementById("primary-nav");
if (menuButton != null && navigationMenu != null)
{
    menuButton.addEventListener("click", function()
    {
        var menuOpen = navigationMenu.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", menuOpen);
    });
}
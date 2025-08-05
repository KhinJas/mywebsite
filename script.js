
        function showPopup(){
            document.getElementById('popup').style.display="block";
        }
        function hidePopup(){
            document.getElementById('popup').style.display="none";
        }

        function submitEmail(){
            let email=document.getElementById('email').value;
            if(email){
                alert("Your Discount Code is : YYTTKK");
                hidePopup();
            }else{
                alert("Please enter a valid email.")
            }
            
        }
function validation(){

    var age = document.getElementById("age").value;
    var valid_age_regex = /^[0-9]+$/;

    if( !(age.match(valid_age_regex))){

            if(!(age.match(valid_age_regex))){
                document.getElementById("age_error").style.visibility = "visible";
                document.getElementById("age").style.borderColor = "red";
            }else{
                document.getElementById("age_error").style.visibility = "hidden";
                document.getElementById("age").style.borderColor = "black";
            }
            return false;
        }else{
            
            document.getElementById("age_error").style.visibility = "hidden";
            document.getElementById("age").style.borderColor = "black";
            
        }
    
        }
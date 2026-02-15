$(document).ready(function () { 
    $(".mistake").hide();
    
    $("#pswd").change(function () {
        let pswd = $(this).val();
        $(".mistake").hide();
        if (pswd.length < 8) {
            $("#length").show();
        }
        if (!pswd.match(/[A-z]/)) {
            $("#letter").show();
        }
        if (!pswd.match(/[A-Z]/)) {
            $("#Uletter").show();
        }
        if (!pswd.match(/[0-9]/)) {
            $("#digit").show();
        }
    })
})
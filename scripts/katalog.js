$(function(){
    console.log("wqdqwdqwd")
    $(".btn-group a").on('click', function(){
        var kategory = $(this).text();
        if(kategory == "Все книги"){
            $(this).addClass("active")
            $('#hud').removeClass("active")
            $('#fan').removeClass("active")
            $('#boi').removeClass("active")

            $('.all').removeClass("d-none")
            $('.hud').addClass("d-none")
            $('.fan').addClass("d-none")
            $('.boi').addClass("d-none")
        }
        else if(kategory == "Художественная литература"){
            $(this).addClass("active")
            $('#all').removeClass("active")
            $('#fan').removeClass("active")
            $('#boi').removeClass("active")

            $('.hud').removeClass("d-none")
            $('.all').addClass("d-none")
            $('.fan').addClass("d-none")
            $('.boi').addClass("d-none")
        }
        else if(kategory == "Фэнтези"){
            $(this).addClass("active")
            $('#all').removeClass("active")
            $('#hud').removeClass("active")
            $('#boi').removeClass("active")

            $('.fan').removeClass("d-none")
            $('.all').addClass("d-none")
            $('.hud').addClass("d-none")
            $('.boi').addClass("d-none")
        }
        else{
            $(this).addClass("active")
            $('#hud').removeClass("active")
            $('#all').removeClass("active")
            $('#fan').removeClass("active")

            $('.boi').removeClass("d-none")
            $('.all').addClass("d-none")
            $('.fan').addClass("d-none")
            $('.hud').addClass("d-none")
        }
     });

     $(".card a").on('click', function(){
       
     });


});
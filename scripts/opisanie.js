$(function(){

    $('form').validate({
        rules: {
        email: {
            required: true,
            email: true
        },
        adres: {
            required: true
            }
        },
        
        messages : {
        email: {
            required: "Пожалуйста введите Email",
            email: "Email должен быть такого формата: abc@domain.tld"
        },
        adres:{
            required: "Пожалуйста введите адрес доставки",
        }

        },
        submitHandler: function() {
            // var email = $('#email').val();
            $('.message-alert').addClass('mesActive');
                setTimeout (() => {
                   $('.message-alert').removeClass('mesActive');
                }, 3000);

          }
    });
  });
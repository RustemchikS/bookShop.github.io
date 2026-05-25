$(function() {
    $('form').validate({
        rules: {
            login: {
                required: true
            },
            password: {
                required: true
            },
        },
            messages: {
                login: {
                    required: "Пожалуйста введите login",
                },
                password: {
                    required: "Пожалуйста введите пароль",
                },

            },
            submitHandler: function() {
                console.log("wefwewef")
                // $('.message-alert').addClass('mesActive');
                // setTimeout(() => {
                //     $('.message-alert').removeClass('mesActive');
                // }, 3000);
            }

    });
});
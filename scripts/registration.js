$(function() {

    $('#name').bind("change keyup input click", function () {
        if (this.value.match(/[^a-zа-яё\s]/gi)) {
            this.value = this.value.replace(/[^a-zа-яё\s]/gi, '');
        }
    });
    $('#surname').bind("change keyup input click", function () {
        if (this.value.match(/[^a-zа-яё\s]/gi)) {
            this.value = this.value.replace(/[^a-zа-яё\s]/gi, '');
        }
    });
    $('#patronymic').bind("change keyup input click", function () {
        if (this.value.match(/[^a-zа-яё\s]/gi)) {
            this.value = this.value.replace(/[^a-zа-яё\s]/gi, '');
        }
    });

    $('form').validate({
        rules: {
            email: {
                required: true,
                email: true
            },
            name: {
                required: true
            },
            surname: {
                required: true
            },
            patronymic: {
                required: true
            },
            login: {
                required: true
            },
            date: {
                required: true,
                date: true
            },
            password: {
                required: true
            },
        },
        messages : {
            email: {
                required: "Пожалуйста введите Email",
                email: "Email должен быть такого формата: abc@domain.tld"
            },
            name:{
                required: "Пожалуйста введите своё имя",
            },
            surname:{
                required: "Пожалуйста введите свою фамилия",
            },
            patronymic:{
                required: "Пожалуйста введите своё отчество",
            },
            login:{
                required: "Пожалуйста придумайте login",
            },
            date:{
                required: "Пожалуйста выберите свой день рождения",
                date: "Только дату"
            },
            password:{
                required: "Пожалуйста придумайте пароль",
            },

        },
        submitHandler: function() {
            console.log("wefwewef")
            $('.message-alert').addClass('mesActive');
            setTimeout (() => {
                $('.message-alert').removeClass('mesActive');
            }, 3000);
        }
    });
});
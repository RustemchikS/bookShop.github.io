  $(function() {
      $('#author').bind("change keyup input click", function () {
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
        namebook: {
            required: true
        },
        author: {
            required: true
            },
        year: {
            required: true,
            number: true
        },
        },
        messages : {
        email: {
            required: "Пожалуйста введите Email",
            email: "Email должен быть такого формата: abc@domain.tld"
        },
        namebook:{
            required: "Пожалуйста введите название книги",
        },
        author:{
            required: "Пожалуйста введите автора книги",
        },
        year:{
            required: "Пожалуйста введите год книги",
            number: "Введите цифрами"
        }

        },
        submitHandler: function() {
            var email = $('#email').val();
            var namebook = $('#namebook').val();
            var kategory = $('#kategory').val();
            var author = $('#author').val();
            var year = $('#year').val();
            $('.message-alert').addClass('mesActive');
                setTimeout (() => {
                   $('.message-alert').removeClass('mesActive');
                }, 3000);

            console.log("Email: "+email+", Название книги: "+namebook+", Категория: "+kategory+", Автор: "+author+", Год Выпуска: "+year)
          }
    });
  });
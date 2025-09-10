// alert("Sizda hozir random sonlar chiqishi boshlaydi ")
// let a = Math.floor(Math.random() * 100);
// alert("Random chiqan son: " + a)

// const con = confirm("Biz random sonni 2 ga kopaytrimoqchi va bolmoqchimiz !")

// if (con) {
//     alert("Ranom orqali chqan son:" + a "edi"       
// }





// 1. Первое окно (старт)
alert("Sizda hozir random sonlar chiqishni boshladi 🙂");

// 2. Генерация случайного числа
let randomNumber = Math.floor(Math.random() * 100) + 1;
alert("Random orqali chiqqan son: " + randomNumber);

// 3. Показываем confirm (но результат от него не важен)
confirm("biz random sonni 2 ga kopaytirmoqchi va bo‘lmoqchimiz !");

// 4. Вычисления
let multiplied = randomNumber * 2;
let divided = multiplied / 2;
let remainder = divided % 3;

// 5. Итоговое сообщение
alert(
  "Random orqali chiqqan son: " + randomNumber + " edi\n" +
  "biz uni 2 ga ko'paytirib " + multiplied + " sonini chiqardik,\n" +
  "va shu sonni 2 ga bo'lib: " + divided + " sonini chiqardik,\n" +
  "va shu sonni 3 ga bolgandagi qoldiq: " + remainder + " sonini chiqardik"
);

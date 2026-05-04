$(document).ready(function () {

    // 1. إظهار وإخفاء التفاصيل عند الضغط على Checkbox (مطلوب 5 علامات)
    $('.showDetails').on('change', function () {
        if ($(this).is(':checked')) {
            $(this).closest('tr').next('.detailsRow').show();
        } else {
            $(this).closest('tr').next('.detailsRow').hide();
        }
    });

    // 2. إظهار نموذج الطلب عند الضغط على زر "متابعة"
    $('#continueBtn').on('click', function () {
        // نتحقق أولاً إذا اختار المستخدم وجبة واحدة على الأقل
        if ($('.selectMeal:checked').length > 0) {
            $('#orderForm').show();
        } else {
            alert("يرجى اختيار وجبة واحدة على الأقل للمتابعة.");
        }
    });

    // 3. برمجة زر "إرسال" والتحقق من البيانات (الـ Validation)
    $('#submitBtn').on('click', function () {
        
        // جلب القيم من الحقول
        let fullName = $('#fullName').val().trim();
        let bankAccount = $('#bankAccount').val().trim();
        let mobile = $('#mobile').val().trim();
        let orderDate = $('#orderDate').val().trim();

        // التعبيرات المنتظمة (Regex) حسب شروط الوظيفة
        let nameRegex = /^[a-zA-Z]+\s[a-zA-Z]+$/; // اسم وفراغ وكنية بالإنكليزي (10 علامات)
        let bankRegex = /^\d{6}$/;                // 6 خانات رقمية (10 علامات)
        let mobileRegex = /^09(3|4|5|6|8|9)\d{7}$/; // أرقام سيريتل أو MTN (10 علامات)
        let dateRegex = /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[012])-(19|20)\d\d$/; // dd-mm-yyyy (10 علامات)

        // التحقق من صحة الإدخالات
        if (!nameRegex.test(fullName)) {
            alert("خطأ: يجب إدخال الاسم بالإنكليزية (اسم وكنية فقط وبينهما فراغ واحد).");
            return;
        }
        if (!bankRegex.test(bankAccount)) {
            alert("خطأ: رقم الحساب المصرفي يجب أن يتكون من 6 خانات فقط.");
            return;
        }
        if (mobile !== "" && !mobileRegex.test(mobile)) {
            alert("خطأ: رقم الموبايل غير صحيح (يجب أن يبدأ بـ 09 ويتبع نمط سيريتل أو MTN).");
            return;
        }
        if (orderDate !== "" && !dateRegex.test(orderDate)) {
            alert("خطأ: تنسيق التاريخ غير صحيح، يرجى الالتزام بـ dd-mm-yyyy.");
            return;
        }

        // 4. حساب المبالغ في حال كانت البيانات صحيحة (10 علامات)
        let total = 0;
        $('.selectMeal:checked').each(function () {
            total += parseInt($(this).data('price'));
        });

        let tax = total * 0.10; // ضريبة 10%
        let netAmount = total + tax;

        // إظهار النتيجة للمستخدم
        alert("تم استلام طلبك بنجاح!\n" +
              "المجموع: " + total + " ل.س\n" +
              "الضريبة (10%): " + tax + " ل.س\n" +
              "الصافي المطلوب: " + netAmount + " ل.س");
    });
});
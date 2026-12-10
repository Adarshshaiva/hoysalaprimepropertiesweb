(function ($) {
    "use strict";

    function saveToHPPStore(form, sourceLabel) {
        if (!window.HPPStore) return { ok: false };
        const $f = $(form);
        const name = ($f.find('[name="form_name"], [name="name"]').val() || "").trim();
        const email = ($f.find('[name="form_email"]').val() || "").trim();
        const phone = ($f.find('[name="form_phone"], [name="tel"]').val() || "").trim();
        const city = ($f.find('[name="form_city"], [name="city"]').val() || "").trim();
        const propertyType = ($f.find('[name="form_property_type"], [name="propertyType"]').val() || "").trim();
        const plotSize = ($f.find('[name="form_plot_size"], [name="plotSize"]').val() || "").trim();
        const budget = ($f.find('[name="form_budget"], [name="budget"]').val() || "").trim();
        const subject = ($f.find('[name="form_subject"], [name="subject"]').val() || "").trim();
        const message = ($f.find('[name="form_message"]').val() || "").trim();

        return window.HPPStore.addContact({
            name: name,
            email: email,
            phone: phone,
            city: city,
            propertyType: propertyType,
            plotSize: plotSize,
            budget: budget,
            subject: subject,
            message: message,
            source: sourceLabel
        });
    }

    if ($("#contact_form").length && $.fn.validate) {
        $("#contact_form").validate({
            submitHandler: function (form) {
                var form_btn = $(form).find('button[type="submit"]');
                var form_result_div = "#form-result";
                $(form_result_div).remove();
                form_btn.before('<div id="form-result" class="alert alert-success mt-2 mb-3" role="alert" style="display: none;"></div>');
                var form_btn_old_msg = form_btn.html();
                form_btn.prop("disabled", true).html(form_btn.data("loading-text") || "Sending...");

                (async function () {
                    try {
                        var res = await saveToHPPStore(form, "Contact Page");
                        if (res && res.ok) {
                            form.reset();
                            $(form_result_div)
                                .removeClass("alert-danger")
                                .addClass("alert-success")
                                .html("<strong>Thank you!</strong> Your message has been submitted and recorded in our inquiry report. Our team will reach out shortly.")
                                .fadeIn("slow");
                        } else {
                            $(form_result_div)
                                .removeClass("alert-success")
                                .addClass("alert-danger")
                                .html((res && res.error) ? res.error : "Could not save inquiry right now. Please call +91 78996 97494 directly.")
                                .fadeIn("slow");
                        }
                    } catch (err) {
                        $(form_result_div)
                            .removeClass("alert-success")
                            .addClass("alert-danger")
                            .html("Could not save inquiry right now. Please call +91 78996 97494 directly.")
                            .fadeIn("slow");
                    } finally {
                        form_btn.prop("disabled", false).html(form_btn_old_msg);
                        setTimeout(function () {
                            $(form_result_div).fadeOut("slow");
                        }, 7000);
                    }
                })();

                return false;
            }
        });
    }
})(jQuery);

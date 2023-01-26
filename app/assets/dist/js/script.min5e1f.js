"use strict";

// URL Base
var url_base = $("#infos").data("url-base"); // DEBOUNCE (Melhora a performance de funções repetitivas como "Scroll / Resize")

var debounce = function debounce(n, t, u) {
  var e;
  return function () {
    var a = this,
        i = arguments,
        o = function o() {
      e = null, u || n.apply(a, i);
    },
        r = u && !e;

    clearTimeout(e), e = setTimeout(o, t), r && n.apply(a, i);
  };
}; // Verifica se o tamanho da tela é menor do que o tamanho passado (Útil em caso de verificação de responsividade)


function isMobileX(screenSize) {
  return $(window).width() < screenSize;
} // Formata um valor para o formato de moeda real (R$)


function formataMoeda(v, c, d, t) {
  var n = v,
      c = isNaN(c = Math.abs(c)) ? 2 : c,
      d = d == undefined ? "," : d,
      t = t == undefined ? "." : t,
      s = n < 0 ? "-" : "",
      i = parseInt(n = Math.abs(+n || 0).toFixed(c)) + "",
      j = (j = i.length) > 3 ? j % 3 : 0;
  return s + (j ? i.substr(0, j) + t : "") + i.substr(j).replace(/(\d{3})(?=\d)/g, "$1" + t) + (c ? d + Math.abs(n - i).toFixed(c).slice(2) : "");
} // Copia uma string para a área de transferência


function copyToClipboard(str) {
  var el = document.createElement("textarea");
  el.value = str;
  el.setAttribute("readonly", "");
  el.style.position = "absolute";
  el.style.left = "-9999px";
  document.body.appendChild(el);
  var selected = document.getSelection().rangeCount > 0 ? document.getSelection().getRangeAt(0) : false;
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);

  if (selected) {
    document.getSelection().removeAllRanges();
    document.getSelection().addRange(selected);
  }
}
"use strict";

/* =================== LOADING =================== */
// Exibe loading
function showLoading() {
  $('.loading').fadeIn();
} // Oculta loading


function hideLoading() {
  $('.loading').fadeOut();
}
"use strict";

/* =================== MODAL =================== */
// Abre o modal
function openModal(modal) {
  $('body').css('overflow', 'hidden');
  $('#' + modal).addClass('open');
} // Fecha o modal


function closeModal(modal) {
  $('body').css('overflow', 'auto');
  $('#' + modal).removeClass('open');
} // Abre o modal de alerta


function showAlert(titulo, mensagem, tipo) {
  $('#modal-alert').removeClass('success warning error');
  $('#modal-alert').addClass(tipo);
  $('#alert-titulo').text(titulo);
  $('#alert-texto').html(mensagem);
  openModal('modal-alert');
}

jQuery(document).ready(function ($) {
  // Abre o modal ao clicar no botão
  $('.modal-open').on('click', function (e) {
    e.preventDefault();
    openModal($(this).data('modal'));
  }); // Fecha o modal ao clicar no botão

  $('.modal-close').on('click', function (e) {
    e.preventDefault();
    closeModal($(this).data('modal'));
  }); // Fecha o modal ao clicar em qualquer outro lugar da tela

  $('.modal').on('click', function (e) {
    if (e.target == this && !$(this).hasClass('modal-force')) {
      closeModal($(this).attr('id'));
    }
  }); // Fecha o modal ao pressionar a tecla ESC

  $(document).on('keyup', function (e) {
    if (e.keyCode == 27) {
      $('.modal.open').not('.modal-force').each(function () {
        closeModal($(this).attr('id'));
      });
    }
  });
});
"use strict";

/* =================== TABS =================== */
jQuery(document).ready(function ($) {
  $('.tabs-abas li').on('click', function () {
    var tabId = $(this).data('tab');
    $('.tabs-abas li').removeClass('active');
    $('.tab-content').removeClass('active');
    $('#' + tabId).addClass('active');
    $(this).addClass('active');
  });
});
"use strict";

/* =================== SMOOTH SCROLL (SCROLL SUAVE) =================== */
// Scroll para um determinado elemento
function scrollToX(element) {
  var offset = isMobileX(760) ? 0 : $('.header').outerHeight();
  var top = $(element) ? $(element).offset().top - offset : 0;
  $('html, body').animate({
    scrollTop: top
  }, 500);
}

jQuery(document).ready(function ($) {
  // Scroll suave para âncoras
  $('a[href^="#"]:not([href="#"]):not([href="#0"])').click(function (ev) {
    ev.preventDefault();

    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') || location.hostname == this.hostname) {
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');

      if (target.length) {
        scrollToX(target);
        return false;
      }
    }
  }); // Scroll suave para links externos

  $(document).on("ready", function () {
    var urlHash = window.location.href.split("#")[1];

    if (urlHash && urlHash != 0) {
      scrollToX('#' + urlHash);
    }
  });
});
"use strict";

/* =================== HEADER FULL =================== */
jQuery(document).ready(function ($) {
  var header = $('.header-full');

  if (header.length > 0) {
    var toggleHeaderFull = function toggleHeaderFull() {
      var scrollTop = $(window).scrollTop();

      if (scrollTop > 100) {
        header.addClass('active');
      } else {
        header.removeClass('active');
      }
    };

    toggleHeaderFull();
    $(window).on('scroll', debounce(function () {
      toggleHeaderFull();
    }, 10));
  }
});
"use strict";

/* =================== MENU MOBILE =================== */
jQuery(document).ready(function ($) {
  // Open menu
  $('#menu-btn-mobile').on('click', function () {
    toggleNav();
  }); // Open submenu

  $('.has-children').children('a').on('click', function (event) {
    //prevent default clicking on direct children of .has-children 
    event.preventDefault();
    var selected = $(this);
    selected.next('ul').removeClass('is-hidden').end().parent('.has-children').parent('ul').addClass('move-out');
    $('.cd-dropdown-content').scrollTop(0);
  }); // Voltar

  $('.go-back').on('click', function () {
    var selected = $(this),
        visibleNav = $(this).parent('ul').parent('.has-children').parent('ul');
    selected.parent('ul').addClass('is-hidden').parent('.has-children').parent('ul').removeClass('move-out');
    $('.cd-dropdown-content').scrollTop(0);
  }); // Close menu

  $('.cd-dropdown-wrapper').on('click', function (ev) {
    if (ev.target == this) {
      closeNav();
    }
  }); // Close menu on swipe

  $('body').on('swipeleft', function (ev) {
    closeNav();
  }); // Toggle menu

  function toggleNav() {
    var navIsVisible = !$('.cd-dropdown').hasClass('dropdown-is-active') ? true : false;
    $('.cd-dropdown').toggleClass('dropdown-is-active', navIsVisible);
    $('.cd-dropdown-trigger').toggleClass('dropdown-is-active', navIsVisible);
    $('.cd-dropdown-wrapper').toggleClass('active');
    $('#menu-btn-mobile').addClass('active');

    if (!navIsVisible) {
      $('.cd-dropdown').one('webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend', function () {
        $('.has-children ul').addClass('is-hidden');
        $('.move-out').removeClass('move-out');
        $('.is-active').removeClass('is-active');
        $('#menu-btn-mobile').removeClass('active');
      });
    }
  } // Open menu


  function openNav() {
    var navIsVisible = !$('.cd-dropdown').hasClass('dropdown-is-active') ? true : false;
    $('.cd-dropdown').addClass('dropdown-is-active', navIsVisible);
    $('.cd-dropdown-trigger').addClass('dropdown-is-active', navIsVisible);
    $('.cd-dropdown-wrapper').addClass('active');
    $('#menu-btn-mobile').addClass('active');

    if (!navIsVisible) {
      $('.cd-dropdown').one('webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend', function () {
        $('.has-children ul').addClass('is-hidden');
        $('.move-out').removeClass('move-out');
        $('.is-active').removeClass('is-active');
        $('#menu-btn-mobile').removeClass('active');
      });
    }
  } // Close menu


  function closeNav() {
    var navIsVisible = !$('.cd-dropdown').hasClass('dropdown-is-active') ? true : false;
    $('.cd-dropdown').removeClass('dropdown-is-active', navIsVisible);
    $('.cd-dropdown-trigger').removeClass('dropdown-is-active', navIsVisible);
    $('.cd-dropdown-wrapper').removeClass('active');
    $('#menu-btn-mobile').removeClass('active');

    if (!navIsVisible) {
      $('.cd-dropdown').one('webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend', function () {
        $('.has-children ul').addClass('is-hidden');
        $('.move-out').removeClass('move-out');
        $('.is-active').removeClass('is-active');
        $('#menu-btn-mobile').removeClass('active');
      });
    }
  }
});
"use strict";

/* =================== VOLTAR AO TOPO =================== */
jQuery(document).ready(function ($) {
  function toggleGoTop() {
    var scrollTop = $(window).scrollTop();

    if (scrollTop > 100) {
      $(".gotop").addClass("active");
    } else {
      $(".gotop").removeClass("active");
    }
  }

  toggleGoTop();
  $(window).on("scroll", debounce(function () {
    toggleGoTop();
  }, 100));
  $(".gotop").on("click", function () {
    scrollToX("html");
  });
});
"use strict";

/* =================== MÁSCARAS DOS CAMPOS =================== */
// VALOR
$('.valor').mask('000.000.000.000.000,00', {
  reverse: true
}); // CEP

$(".cep").mask("00000-000"); // DATA

$(".data").mask("00/00/0000"); // CPF

$(".cpf").mask("000.000.000-00", {
  reverse: true
}); // CNPJ

$(".cnpj").mask("00.000.000/0000-00", {
  reverse: true
}); // CPF OU CNPJ

var cpfCnpj = function cpfCnpj(val) {
  return val.length > 14 ? '00.000.000/0000-00' : '000.000.000-009';
},
    optionsDocumento = {
  onKeyPress: function onKeyPress(val, e, field, options) {
    field.mask(cpfCnpj(val), options);
  }
};

$('.cpf-cnpj').mask(cpfCnpj, optionsDocumento); // TELEFONE

var telefoneSP = function telefoneSP(val) {
  return val.replace(/\D/g, '').length === 11 ? '(00) 00000-0000' : '(00) 0000-00009';
},
    spOptions = {
  onKeyPress: function onKeyPress(val, e, field, options) {
    field.mask(telefoneSP.apply({}, arguments), options);
  }
};

$('.telefone').mask(telefoneSP, spOptions); // CARTÃO DE CRÉDITO

$(".card-numero").mask("0000 0000 0000 0000", {
  reverse: true
}); // CARTÃO DE CRÉDITO (VALIDADE)

$(".card-validade").mask("00/00"); // DATEPICKER 
// https://flatpickr.js.org

$('.datepicker').flatpickr({
  dateFormat: "d/m/Y",
  //defaultDate: "today",
  disableMobile: "true",
  locale: {
    weekdays: {
      shorthand: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
      longhand: ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"]
    },
    months: {
      shorthand: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
      longhand: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]
    },
    rangeSeparator: " até "
  }
});
"use strict";

(function ($) {
  'use strict'; // Valida CPF

  function validarCPF(r) {
    var t, a, n, e, i;
    if (i = 1, (r = r.replace(/[^\d]+/g, "")).length < 11) return !1;

    for (e = 0; e < r.length - 1; e++) {
      if (r.charAt(e) != r.charAt(e + 1)) {
        i = 0;
        break;
      }
    }

    if (i) return !1;

    for (t = r.substring(0, 9), a = r.substring(9), n = 0, e = 10; e > 1; e--) {
      n += t.charAt(10 - e) * e;
    }

    if ((n % 11 < 2 ? 0 : 11 - n % 11) != a.charAt(0)) return !1;

    for (t = r.substring(0, 10), n = 0, e = 11; e > 1; e--) {
      n += t.charAt(11 - e) * e;
    }

    return (n % 11 < 2 ? 0 : 11 - n % 11) == a.charAt(1);
  } // Valida CNPJ


  function validarCNPJ(r) {
    if ("" == (r = r.replace(/[^\d]+/g, ""))) return !1;
    if (14 != r.length) return !1;
    if ("00000000000000" == r || "11111111111111" == r || "22222222222222" == r || "33333333333333" == r || "44444444444444" == r || "55555555555555" == r || "66666666666666" == r || "77777777777777" == r || "88888888888888" == r || "99999999999999" == r) return !1;

    for (var t = r.length - 2, n = r.substring(0, t), a = r.substring(t), e = 0, i = t - 7, u = t; u >= 1; u--) {
      e += n.charAt(t - u) * i--, i < 2 && (i = 9);
    }

    var f = e % 11 < 2 ? 0 : 11 - e % 11;
    if (f != a.charAt(0)) return !1;

    for (t += 1, n = r.substring(0, t), e = 0, i = t - 7, u = t; u >= 1; u--) {
      e += n.charAt(t - u) * i--, i < 2 && (i = 9);
    }

    return (f = e % 11 < 2 ? 0 : 11 - e % 11) == a.charAt(1);
  } // Valide CPF ou CNPJ


  function validaCPForCNPJ(value) {
    return validarCPF(value) || validarCNPJ(value);
  } // Nome completo 


  window.Parsley.addValidator('fullname', {
    validateString: function validateString(value) {
      var value = value.trim().split(' ');
      return value.length > 1;
    },
    messages: {
      'pt-br': 'Digite o nome completo.'
    }
  }); // Valida CPF

  window.Parsley.addValidator('cpf', {
    validateString: function validateString(value) {
      return validarCPF(value);
    },
    messages: {
      'pt-br': 'Informe um número de CPF válido.'
    }
  }); // Valida CNPJ

  window.Parsley.addValidator('cnpj', {
    validateString: function validateString(value) {
      return validarCNPJ(value);
    },
    messages: {
      'pt-br': 'Informe um número de CNPJ válido.'
    }
  }); // Valida CPF ou CNPJ

  window.Parsley.addValidator('cpf_cnpj', {
    validateString: function validateString(value) {
      return validaCPForCNPJ(value);
    },
    messages: {
      'pt-br': 'Informe um número de CPF ou CNPJ válido.'
    }
  }); // Verifica um campo com validação externa (Ex: E-mail já cadastrado no sistema)

  window.Parsley.addAsyncValidator('remote', function (resposta) {
    return resposta.responseText == "ok";
  }); // Tamanho do arquivo

  window.Parsley.addValidator('maxfilesize', {
    validateString: function validateString(value, maxSize, parsleyInstance) {
      var files = parsleyInstance.$element[0].files;
      return files.length != 1 || files[0].size <= maxSize * 1048576;
    },
    requirementType: 'integer',
    messages: {
      'pt-br': 'Este arquivo não deve ser maior que %s Mb'
    }
  }); // Exibe o 'check' nos campos validados com sucesso

  window.Parsley.on('field:success', function () {
    this.$element.parent('.show-validacao').addClass('valid');
  }).on('field:error', function () {
    this.$element.parent('.show-validacao').removeClass('valid');
  }); // Instancia o validador

  $('.form-validation').parsley(); // Contador de caracter

  $('textarea[maxlength]').each(function () {
    var limite = $(this).attr('maxlength');
    var count = $(this).val().length;
    $(this).after('<span class="caracter_count"></span>');
    var countEle = $(this).next('.caracter_count');
    countEle.text(count + '/' + limite);
  }).on('keyup keydown keypress', function () {
    var limite = $(this).attr('maxlength');
    var count = $(this).val().length;
    var countEle = $(this).next('.caracter_count');
    countEle.text(count + '/' + limite);
  });
})(jQuery);
"use strict";

/* =================== COMPLETA ENDEREÇO =================== */
jQuery(document).ready(function ($) {
  $('.cep_completa').on('change', function () {
    var input = $(this);
    var cep = $(this).val();
    var url = $(this).data('url');
    var loading = input.prev('.campo-loading');
    $.ajax({
      url: url,
      type: 'POST',
      data: {
        cep: cep
      },
      beforeSend: function beforeSend() {
        loading.fadeIn();
        input.prop('disabled', true);
      },
      success: function success(data) {
        console.log(data);
        loading.fadeOut();
        input.prop('disabled', false);

        try {
          var endereco = JSON.parse(data);
          $('#logradouro').val(endereco.logradouro);
          $('#bairro').val(endereco.bairro);
          $('#cidade').val(endereco.cidade);
          $('#estado').val(endereco.uf);
          $('#numero').focus();
          $('#logradouro').parsley().validate();
          $('#bairro').parsley().validate();
          $('#cidade').parsley().validate();
          $('#estado').parsley().validate();
        } catch (e) {
          return false;
        }
      },
      error: function error(xhr, type, exception) {
        loading.fadeOut();
        input.prop('disabled', false);
        console.log("ajax error response type " + type);
      }
    });
  });
});
"use strict";

// Altera a posição da imagem no mobile
$(function () {
  if (isMobileX(760)) {
    $('.load-img-mobile').each(function () {
      var container = $(this);
      var img = $('[data-id-img="' + container.data('img') + '"]');
      img.attr('data-aos', '');
      img.appendTo(container);
    });
  }
});
"use strict";

(function () {
  "use strict";

  function updateNumberPicker() {
    $(".number-picker-input").each(function () {
      var btnSub = $(this).find(".number-picker-sub");
      var btnAdd = $(this).find(".number-picker-add");
      var input = $(this).find("input");
      var min = Number(input.data("min"));
      var max = Number(input.data("max"));
      var qtde = Number(input.val());

      if (!isNaN(min) && qtde === min) {
        btnSub.addClass("disabled");
      } else {
        btnSub.removeClass("disabled");
      }

      if (!isNaN(max) && qtde === max) {
        btnAdd.addClass("disabled");
      } else {
        btnAdd.removeClass("disabled");
      }
    });
  }

  updateNumberPicker();
  $(".number-picker-sub").on("click", function (e) {
    e.preventDefault();
    var input = $($(this).data("target"));
    var min = Number(input.data("min"));
    var qtde = Number(input.val());

    if (isNaN(min) || qtde > min) {
      qtde--;
      input.val(qtde);
      input.trigger("change");
      updateNumberPicker();
    }
  });
  $(".number-picker-add").on("click", function (e) {
    e.preventDefault();
    var input = $($(this).data("target"));
    var max = Number(input.data("max"));
    var qtde = Number(input.val());

    if (isNaN(max) || qtde < max) {
      qtde++;
      input.val(qtde);
      input.trigger("change");
      updateNumberPicker();
    }
  });
})();
"use strict";

// GOOGLE RECAPTCHA V2
var $recaptchaEls = $(".recaptcha-el"); // Inicializa o Recaptcha

var initRecaptcha = function initRecaptcha() {
  $recaptchaEls.each(function () {
    // Variáveis
    var $el = $(this);
    var $form = $("#" + $el.data("form"));
    var sitekey = $el.data("key");
    var recaptcha = grecaptcha.render($el.get(0), {
      sitekey: sitekey,
      callback: reCaptchaVerify,
      "expired-callback": reCaptchaExpired
    });
    var $inputResponse = $form.find(".g-recaptcha-response");
    $inputResponse.prop("required", true); // Verifica se a validação foi realizada antes de enviar o formulário

    function reCaptchaVerify(response) {
      if (response === $inputResponse.val()) {
        $inputResponse.prop("required", false);
      } else {
        $inputResponse.prop("required", true);
      }

      $form.parsley().validate();
    }
  });
}; // Função chamada ao expirar a validação


function reCaptchaExpired() {//location.reload();

  /* showAlert(
    "Atenção",
    "Validação expirada, verifique novamente que não é um robô.",
    "warning"
  ); */
}
"use strict";

// ------------------------------------
// Botões de Compartilhamento
// ------------------------------------
(function () {
  "use strict"; // Variáveis

  var url = location.href;
  var urlEncoded = encodeURIComponent(url);
  var pageTitle = document.title;
  var pageTitleEncoded = encodeURIComponent(pageTitle);
  var $btnFacebook = $(".share-button.facebook");
  var $btnTwitter = $(".share-button.twitter");
  var $btnWhatsApp = $(".share-button.whatsapp");
  var $btnLinkedIn = $(".share-button.linkedin");
  var $btnCopyLink = $(".share-button.copy-link"); // Cria o link de compartilhamento para o Facebook

  function makeShareLinkFacebook() {
    var shareLinkFacebook = "https://www.facebook.com/sharer/sharer.php?u=" + urlEncoded;
    $btnFacebook.attr("href", shareLinkFacebook);
  }

  makeShareLinkFacebook(); // Cria o link de compartilhamento para o Twiiter

  function makeShareLinkTwiiter() {
    var shareLinkTwiiter = "https://twitter.com/intent/tweet?url=" + urlEncoded + "&text=" + pageTitle;
    $btnTwitter.attr("href", shareLinkTwiiter);
  }

  makeShareLinkTwiiter(); // Cria o link de compartilhamento para o WhatsApp

  function makeShareLinkWhatsApp() {
    var shareLinkWhatsApp = "https://api.whatsapp.com/send?text=" + pageTitle + " " + urlEncoded;
    $btnWhatsApp.attr("href", shareLinkWhatsApp);
  }

  makeShareLinkWhatsApp(); // Cria o link de compartilhamento para o LinkedIn

  function makeShareLinkLinkedIn() {
    var shareLinkLinkedIn = "https://www.linkedin.com/shareArticle?mini=true&url=" + urlEncoded + "&title=" + pageTitleEncoded;
    $btnLinkedIn.attr("href", shareLinkLinkedIn);
  }

  makeShareLinkLinkedIn(); // Evento de click no botão para copiar o link da página

  $btnCopyLink.on("click", function (ev) {
    ev.preventDefault();
    copyToClipboard(url);
    showAlert("Link Copiado", "O link para esta página foi copiado com sucesso.", "success");
  });
})();
"use strict";

/* =================== SLIDE HOME =================== */
jQuery(document).ready(function ($) {
  $(".slide-home").on("init", function () {
    $(".slide-content").show();
  }).slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    autoplay: true,
    autoplaySpeed: 5000,
    adaptiveHeight: true
  }).on("beforeChange", function () {
    $(".slide-content").hide();
  }).on("afterChange", function () {
    $(".slide-content").show();
  });
});
"use strict";

/* =================== SERVIÇOS HOME =================== */
jQuery(document).ready(function ($) {
  $(".carrosel-servicos").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [{
      breakpoint: 1199,
      settings: {
        slidesToShow: 3
      }
    }, {
      breakpoint: 760,
      settings: "unslick"
    }]
  });
});
"use strict";

/* =================== BLOCOS HOME =================== */
jQuery(document).ready(function ($) {
  $('.carrosel-blocos').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [{
      breakpoint: 1199,
      settings: {
        slidesToShow: 3
      }
    }, {
      breakpoint: 760,
      settings: {
        slidesToShow: 1
      }
    }]
  });
});
"use strict";

/* =================== CLIENTES =================== */
jQuery(document).ready(function ($) {
  $('.carrosel-clientes').slick({
    slidesToShow: 6,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [{
      breakpoint: 1119,
      settings: {
        slidesToShow: 4
      }
    }, {
      breakpoint: 760,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2
      }
    }]
  });
});
"use strict";

/* =================== DEPOIMENTOS =================== */
jQuery(document).ready(function ($) {
  $(".carrosel-depoimentos").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    adaptiveHeight: true
  });
});
"use strict";

/* =================== BLOG HOME =================== */
jQuery(document).ready(function ($) {
  $(".carrosel-blog").slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    adaptiveHeight: true,
    autoplaySpeed: 3000,
    responsive: [{
      breakpoint: 1199,
      settings: {
        slidesToShow: 3
      }
    }, {
      breakpoint: 760,
      settings: {
        slidesToShow: 1
      }
    }]
  });
});
"use strict";

particlesJS("particles-js", {
  particles: {
    number: {
      value: 80,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: "#ffffff"
    },
    shape: {
      type: "circle",
      stroke: {
        width: 0,
        color: "#000000"
      },
      polygon: {
        nb_sides: 5
      },
      image: {
        src: "img/github.svg",
        width: 100,
        height: 100
      }
    },
    opacity: {
      value: 0.9,
      random: false,
      anim: {
        enable: false,
        speed: 1,
        opacity_min: 0.1,
        sync: false
      }
    },
    size: {
      value: 3,
      random: true,
      anim: {
        enable: false,
        speed: 40,
        size_min: 0.1,
        sync: false
      }
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#ffffff",
      opacity: 0.6,
      width: 1
    },
    move: {
      enable: true,
      speed: 6,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
      attract: {
        enable: false,
        rotateX: 600,
        rotateY: 1200
      }
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: false,
        mode: "repulse"
      },
      onclick: {
        enable: false,
        mode: "push"
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 400,
        line_linked: {
          opacity: 1
        }
      },
      bubble: {
        distance: 400,
        size: 40,
        duration: 2,
        opacity: 8,
        speed: 3
      },
      repulse: {
        distance: 200,
        duration: 0.4
      },
      push: {
        particles_nb: 4
      },
      remove: {
        particles_nb: 2
      }
    }
  },
  retina_detect: true
});
/* var count_particles, stats, update;
stats = new Stats();
stats.setMode(0);
stats.domElement.style.display = "none";
stats.domElement.style.position = "absolute";
stats.domElement.style.left = "0px";
stats.domElement.style.top = "0px";
document.body.appendChild(stats.domElement);
count_particles = document.querySelector(".js-count-particles");
update = function () {
  stats.begin();
  stats.end();
  if (window.pJSDom[0].pJS.particles && window.pJSDom[0].pJS.particles.array) {
    count_particles.innerText = window.pJSDom[0].pJS.particles.array.length;
  }
  requestAnimationFrame(update);
};
requestAnimationFrame(update); */
"use strict";

/* =================== SOBRE HOME =================== */
jQuery(document).ready(function ($) {
  $(".carrosel-sobre-fotos").slick({
    slidesToShow: 5,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [{
      breakpoint: 1199,
      settings: {
        slidesToShow: 4
      }
    }, {
      breakpoint: 760,
      settings: {
        slidesToShow: 2
      }
    }]
  });
});
"use strict";

/* =================== OPORTUNIDADES HOME =================== */
jQuery(document).ready(function ($) {
  $(".carrosel-oportunidades").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [{
      breakpoint: 1199,
      settings: {
        slidesToShow: 2
      }
    }, {
      breakpoint: 760,
      settings: {
        slidesToShow: 1
      }
    }]
  });
});
"use strict";

(function () {
  "use strict";

  $(document).scroll(function () {
    animeScroll($(".count"), function () {
      $(".count").not(".done").each(function () {
        $(this).addClass("done");
        $(this).prop("Counter", 0).animate({
          Counter: $(this).text()
        }, {
          duration: 3000,
          easing: "swing",
          step: function step(now) {
            $(this).text(Math.ceil(now));
          }
        });
      });
    });
  });
})();
"use strict";

/* =================== ENVIA CONTATO =================== */
jQuery(document).ready(function ($) {
  var enviando_formulario = false;
  $("#form-contato").on("submit", function (e) {
    e.preventDefault();
    var obj = this;
    var form = $(obj);
    var submit_btn = form.find("#enviar");
    var submit_btn_text = submit_btn.text();
    var dados = new FormData(obj);

    function volta_submit() {
      submit_btn.attr("disabled", false);
      submit_btn.text(submit_btn_text);
      enviando_formulario = false;
      hideLoading();
    }

    if (!enviando_formulario) {
      $.ajax({
        url: form.attr("action"),
        type: form.attr("method"),
        data: dados,
        processData: false,
        cache: false,
        contentType: false,
        beforeSend: function beforeSend() {
          showLoading();
          enviando_formulario = true;
          submit_btn.attr("disabled", true);
          submit_btn.text("Enviando...");
        },
        success: function success(data) {
          console.log(data);
          volta_submit();

          if (data == "ok") {
            $("#form-contato .campo").val("");
            showAlert("Sucesso", "Obrigado por nos contatar", "success");
          } else {
            showAlert("Erro", "Não foi possível enviar a mensagem.", "error");
          }
        },
        error: function error(xhr, type, exception) {
          volta_submit();
          showAlert("Erro", "Não foi possível enviar a mensagem.", "error");
          console.log("ajax error response type " + type);
        }
      });
    }
  });
});
"use strict";

/* =================== ENVIA CONTATO =================== */
jQuery(document).ready(function ($) {
  var enviando_formulario = false;
  $("#form-trabalhe").on("submit", function (e) {
    e.preventDefault();
    var obj = this;
    var form = $(obj);
    var submit_btn = form.find("#enviar");
    var submit_btn_text = submit_btn.text();
    var dados = new FormData(obj);

    function volta_submit() {
      submit_btn.attr("disabled", false);
      submit_btn.text(submit_btn_text);
      enviando_formulario = false;
      hideLoading();
    }

    if (!enviando_formulario) {
      $.ajax({
        url: form.attr("action"),
        type: form.attr("method"),
        data: dados,
        processData: false,
        cache: false,
        contentType: false,
        beforeSend: function beforeSend() {
          showLoading();
          enviando_formulario = true;
          submit_btn.attr("disabled", true);
          submit_btn.text("Enviando...");
        },
        success: function success(data) {
          console.log(data);
          volta_submit();

          if (data == "ok") {
            $("#form-trabalhe .campo").val("");
            showAlert("Sucesso", "Obrigado por entrar em contato", "success");
          } else {
            showAlert("Erro", "Não foi possível enviar a mensagem.", "error");
          }
        },
        error: function error(xhr, type, exception) {
          volta_submit();
          showAlert("Erro", "Não foi possível enviar a mensagem.", "error");
          console.log("ajax error response type " + type);
        }
      });
    }
  });
});
"use strict";

/* =================== ENVIA ORÇAMENTO =================== */
jQuery(document).ready(function ($) {
  var enviando_formulario = false;
  $("#form-orcamento").on("submit", function (e) {
    e.preventDefault();
    var obj = this;
    var form = $(obj);
    var submit_btn = form.find("#enviar");
    var submit_btn_text = submit_btn.text();
    var dados = new FormData(obj);

    function volta_submit() {
      submit_btn.attr("disabled", false);
      submit_btn.text(submit_btn_text);
      enviando_formulario = false;
      hideLoading();
    }

    if (!enviando_formulario) {
      $.ajax({
        url: form.attr("action"),
        type: form.attr("method"),
        data: dados,
        processData: false,
        cache: false,
        contentType: false,
        beforeSend: function beforeSend() {
          showLoading();
          enviando_formulario = true;
          submit_btn.attr("disabled", true);
          submit_btn.text("Enviando...");
        },
        success: function success(data) {
          console.log(data);
          volta_submit();

          if (data == "ok") {
            closeModal("modal-orcamento");
            $("#form-orcamento .campo").val("");
            showAlert("Sucesso", "Obrigado por solicitar um orçamento", "success");
          } else {
            showAlert("Erro", "Não foi possível enviar a mensagem.", "error");
          }
        },
        error: function error(xhr, type, exception) {
          volta_submit();
          showAlert("Erro", "Não foi possível enviar a mensagem.", "error");
          console.log("ajax error response type " + type);
        }
      });
    }
  });
});
"use strict";

/* =================== VERIFICA E-MAIL CANDIDATO =================== */
jQuery(document).ready(function ($) {
  var enviando_formulario = false;
  $(".verifica-cadastro").on("submit", function (e) {
    e.preventDefault();
    var obj = this;
    var form = $(obj);
    var submit_btn = form.find(".btn");
    var submit_btn_text = submit_btn.text();
    var dados = new FormData(obj);

    function volta_submit() {
      submit_btn.attr("disabled", false);
      submit_btn.text(submit_btn_text);
      enviando_formulario = false;
    }

    if (!enviando_formulario) {
      $.ajax({
        url: form.attr("action"),
        type: form.attr("method"),
        data: dados,
        processData: false,
        cache: false,
        contentType: false,
        beforeSend: function beforeSend() {
          enviando_formulario = true;
          submit_btn.attr("disabled", true);
          submit_btn.text("Aguarde...");
        },
        success: function success(data) {
          console.log(data);
          var dados = JSON.parse(data);
          console.log(dados); // NOVO CADASTRO

          if (dados.status == "2") {
            // Oculta formulário de verificação de e-mail
            $(".verifica-cadastro").hide(); // Carrega dados

            $(".formulario-cadastro p.texto").text("Seu cadastro não foi encontrado. Faça agora mesmo, é simples e rápido!");
            $(".formulario-cadastro #email").val($("#email_verifica").val());
            $(".formulario-cadastro #acao").val("insert");
            $("#candidatar").text("Cadastrar e Concluir Candidatura"); // Exibe o formulário

            $(".formulario-cadastro").show();
          } // JÁ POSSUI CADASTRO
          else if (dados.status == "1") {
              dados = dados.dados; // Exibe a opção de atualizar ou enviar o cv cadastrado

              $("#id_envia").val(dados.id);
              openModal("modal-confirm"); // Carrega dados

              $(".formulario-cadastro p.texto").text("Olá " + dados.nome + "! Atualize seu cadastro.");
              $(".formulario-cadastro #id_edit").val(dados.id);
              $(".formulario-cadastro #nome").val(dados.nome);
              $(".formulario-cadastro #email").val(dados.email);
              $(".formulario-cadastro #telefone").val(dados.telefone);
              $(".formulario-cadastro #cargo_id").val(dados.cargo_id);
              $(".formulario-cadastro #cep").val(dados.cep);
              $(".formulario-cadastro #logradouro").val(dados.logradouro);
              $(".formulario-cadastro #cidade").val(dados.cidade);
              $(".formulario-cadastro #estado").val(dados.estado);
            } // JÁ SE CANDIDATOU A VAGA
            else if (dados.status == "3") {
                showAlert("Atenção", "Você já se candidatou a essa vaga.", "warning");
              } // Erro
              else {
                  showAlert("Erro", "Não foi possível realizar essa operação.", "error");
                }

          volta_submit();
        },
        error: function error(xhr, type, exception) {
          volta_submit();
          showAlert("Erro", "Não foi possível realizar essa operação.", "error");
          console.log("ajax error response type " + type);
        }
      });
    }
  });
}); // Exibe o formulário para atualizar o currículo

$("#update_cad").on("click", function () {
  // Fecha a janela de confirmação
  closeModal("modal-confirm"); // Oculta formulário de verificação de e-mail

  $(".verifica-cadastro").hide();
  $(".formulario-cadastro #acao").val("update");
  $("#candidatar").text("Atualizar e Concluir Candidatura"); // Exibe o formulário

  $(".formulario-cadastro").show();
});
/* =================== ENVIA CURRÍCULO =================== */

jQuery(document).ready(function ($) {
  var enviando_formulario = false;
  $(".formulario-cadastro, .formulario-enviar").on("submit", function (e) {
    e.preventDefault();
    var obj = this;
    var form = $(obj);
    var submit_btn = form.find("#candidatar");
    var submit_btn2 = form.find("#enviar_cad");
    var submit_btn_text = submit_btn.text();
    var submit_btn_text2 = submit_btn2.text();
    var dados = new FormData(obj);

    function volta_submit() {
      submit_btn.attr("disabled", false);
      submit_btn.text(submit_btn_text);
      submit_btn2.attr("disabled", false);
      submit_btn2.text(submit_btn_text2);
      enviando_formulario = false;
      hideLoading();
    }

    if (!enviando_formulario) {
      $.ajax({
        url: form.attr("action"),
        type: form.attr("method"),
        data: dados,
        processData: false,
        cache: false,
        contentType: false,
        beforeSend: function beforeSend() {
          showLoading();
          enviando_formulario = true;
          submit_btn.attr("disabled", true);
          submit_btn.text("Aguarde...");
          submit_btn2.attr("disabled", true);
          submit_btn2.text("Aguarde");
        },
        success: function success(data) {
          console.log(data);
          volta_submit();

          if (data == "ok") {
            $("#id_envia").val("");
            $(".formulario-cadastro .campo").val("");
            $(".formulario-cadastro #id_edit").val("");
            closeModal("modal-confirm");
            closeModal("modal-vaga");
            $(".verifica-cadastro").show();
            $(".formulario-cadastro").hide();
            $(".formulario-cadastro #acao").val("");
            submit_btn.text("...");
            showAlert("Sucesso", "Obrigado pela sua candidatura! Em caso de aderência aos requisitos da vaga, em breve entraremos em contato.", "success");
          } else {
            showAlert("Erro", "Não foi possível realizar essa operação.", "error");
          }
        },
        error: function error(xhr, type, exception) {
          volta_submit();
          showAlert("Erro", "Não foi possível realizar essa operação.", "error");
          console.log("ajax error response type " + type);
        }
      });
    }
  });
});
"use strict";

// Fixar contato na lateral
(function () {
  "use strict";

  function isMobileX(screenSize) {
    return $(window).width() < screenSize;
  }

  if (!isMobileX(760) && $("#info").length > 0) {
    var topSpacing = 210;
    var bottomSpacing = 550; //console.log(topSpacing);

    $("#info").sticky({
      topSpacing: topSpacing,
      bottomSpacing: bottomSpacing
    });
  }
})();
"use strict";

/* =================== CADASTRA COMENTÁRIO =================== */
jQuery(document).ready(function ($) {
  var enviando_formulario = false;
  $('#form-comentario').on('submit', function (e) {
    e.preventDefault();
    var obj = this;
    var form = $(obj);
    var submit_btn = form.find('.btn');
    var submit_btn_text = submit_btn.text();
    var dados = new FormData(obj);

    function volta_submit() {
      submit_btn.attr('disabled', false);
      submit_btn.text(submit_btn_text);
      enviando_formulario = false;
      hideLoading();
    }

    if (!enviando_formulario) {
      $.ajax({
        url: form.attr('action'),
        type: form.attr('method'),
        data: dados,
        processData: false,
        cache: false,
        contentType: false,
        beforeSend: function beforeSend() {
          showLoading();
          enviando_formulario = true;
          submit_btn.attr('disabled', true);
          submit_btn.text('Aguarde...');
        },
        success: function success(data) {
          console.log(data);
          volta_submit();

          if (data == "ok") {
            closeModal('modal-comentario');
            $('#form-comentario .campo').val('');
            showAlert('Sucesso', 'Seu comentário foi enviado com sucesso.', 'success');
          } else {
            showAlert('Erro', 'Não foi possível realizar essa operação.', 'error');
          }
        },
        error: function error(xhr, type, exception) {
          volta_submit();
          showAlert('Erro', 'Não foi possível realizar essa operação.', 'error');
          console.log("ajax error response type " + type);
        }
      });
    }
  });
});
"use strict";

/* =================== CADASTRA NEWSLETTER =================== */
jQuery(document).ready(function ($) {
  var enviando_formulario = false;
  $("#form-newsletter").on("submit", function (e) {
    e.preventDefault();
    var obj = this;
    var form = $(obj);
    var submit_btn = $("#enviar_news");
    var submit_btn_text = submit_btn.text();
    var dados = new FormData(obj);

    function volta_submit() {
      submit_btn.attr("disabled", false);
      submit_btn.text(submit_btn_text);
      enviando_formulario = false;
      hideLoading();
    }

    if (!enviando_formulario) {
      $.ajax({
        url: form.attr("action"),
        type: form.attr("method"),
        data: dados,
        processData: false,
        cache: false,
        contentType: false,
        beforeSend: function beforeSend() {
          showLoading();
          enviando_formulario = true;
          submit_btn.attr("disabled", true);
          submit_btn.text("Aguarde...");
        },
        success: function success(data) {
          console.log(data);
          volta_submit();

          if (data == "ok") {
            $("#form-newsletter .campo").val("");
            showAlert("Sucesso", "Obrigado por inscrever-se", "success");
          } else {
            showAlert("Erro", "Não foi possível realizar essa operação.", "error");
          }
        },
        error: function error(xhr, type, exception) {
          volta_submit();
          showAlert("Erro", "Não foi possível realizar essa operação.", "error");
          console.log("ajax error response type " + type);
        }
      });
    }
  });
});
"use strict";

/* =================== ANIMATE SCROLL =================== */
// Adiciona uma classe aos elementos após o mesmos serem exibidos na tela
function animeScroll(target, animationClass) {
  var documentTop = $(document).scrollTop();
  var windowHeight = $(window).height();
  var offset = windowHeight - windowHeight / 4;
  target.each(function () {
    var eleTop = $(this).offset().top;

    if (documentTop > eleTop - offset) {
      $(this).addClass(animationClass);
    }
  });
}

jQuery(document).ready(function ($) {
  AOS.init({
    duration: 700
  });
});
//# sourceMappingURL=script.min.js.map

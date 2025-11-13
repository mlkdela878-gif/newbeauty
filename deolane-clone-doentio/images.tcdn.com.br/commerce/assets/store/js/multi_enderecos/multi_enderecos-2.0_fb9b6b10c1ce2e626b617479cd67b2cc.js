(function(){
    var elements = {};

    jQuery(document).ready(function() {
        update();
    });

    function update() {
        generateSelectors();
        bindElements();
    }

    function generateSelectors() {
        elements = {
            enderecoAtivo: '.endereco_ativo',
            enderecoAtivoChecked: '.endereco_ativo:checked',
            cep1: '.multienderecos .cep1',
            cep2: '.multienderecos .cep2',
            selectObriga: '.multienderecos-box select.obriga',
            inputObriga: '.multienderecos-box input.obriga',
            form: '#frm2',
            adicionarMais: 'div.adicionar_mais',
            excluirEndereco: '.multienderecos-box .excluir-endereco',
            selectPais: '.multienderecos select.pais'
        };
    }

    function getElement(selector) {
        element = jQuery(document).find(selector);
        if(element.length){
            return element;
        }

        return false;
    }

    function mudaObrigatoriedadeCPFCNPJ(index) {
        var pais = jQuery(this).find('.pais').val().trim();
        var id = jQuery(this).find('.endereco_id').val().trim();

        if (id == 'new_id') {
            return;
        }

        if (pais == 'Brasil' || pais == '') {
            jQuery('#pf_cpf_cliente').addClass('obriga');
            jQuery('#cnpj').addClass('obriga');
            jQuery('.cadastro_label_cpfcnpj').each(function(index) {
                jQuery(this).find('.estrela').text('*');
            });
            return false;
        }

        jQuery('#pf_cpf_cliente').removeClass('obriga');
        jQuery('#cnpj').removeClass('obriga');
        jQuery('.cadastro_label_cpfcnpj').each(function(index) {
            jQuery(this).find('.estrela').text('');
        });
    }

    function exibicao (id) {
        getElement(elements.enderecoAtivo).each(function() {
           var currentElement = jQuery(this);
           var currentId = currentElement.val();
           if(id === currentElement.attr('id')) {
               currentElement.parents('div').removeClass('disabled');
               jQuery('#descricao_' + currentId + '_default').show();
               jQuery('#content_' + currentId + ' > fieldset > p').show();
               jQuery('html, body').animate({
                   scrollTop: currentElement.offset().top - 10
               }, 1000);
           } else {
               currentElement.parents('div').addClass('disabled');
               jQuery('#descricao_' + currentId + '_default').hide();
               jQuery('#content_' + currentId + ' > fieldset > p').hide();
           }
        });
    }

    function alteraLabel() {
        var enderecoAtivo = getElement(elements.enderecoAtivo).parents().find('h3');
        var enderecoAtivoChecked = getElement(elements.enderecoAtivoChecked);

        if(enderecoAtivo && enderecoAtivoChecked) {
            enderecoAtivo.removeClass('active');
            jQuery('#content_' + enderecoAtivoChecked.val() + ' > fieldset > h3').addClass('active');
        }

        jQuery("#multi-endereco-controla .endereco_ativo").each(function(){
            var currentElement = jQuery(this);
            if(currentElement.attr('checked')) {
                jQuery("#content_" + currentElement.val() + " > fieldset > p").fadeIn();
                // jQuery("#content_" + currentElement.val() + " > fieldset > .excluir-endereco").fadeOut();
                jQuery("[for='endereco_" + currentElement.val() + "'] > span.label-endereco").html("Endereço utilizado para entrega do pedido:");
            } else {
                var label = jQuery("#content_" + currentElement.val() + " > fieldset > p > label > input.endereco-descricao").val();
                if(label.length == 0){
                    label = "Campo 'Tipo do endereço' não preenchimento";
                }
                jQuery("[for='endereco_" + currentElement.val() + "'] > span.label-endereco").html(label);
                // jQuery("#content_" + currentElement.val() + " > fieldset > p").fadeOut();
                jQuery("#content_" + currentElement.val() + " > fieldset > .excluir-endereco").fadeIn();
            }
        });
    }

    function unbindElements(callback) {
        for (const [key, value] of Object.entries(elements)) {
            jQuery(value).off();
        }

        if(Boolean(callback)) {
            callback();
        }
    }

    function bindElements() {
        if(getElement(elements.enderecoAtivo)) {
            jQuery(getElement(elements.enderecoAtivo)).on('change', function () {
                alteraLabel()
            });

            jQuery(getElement(elements.enderecoAtivo)).on('click', function () {
                var id = this.id;

                jQuery('.endereco_ativo').attr('checked', false);
                jQuery(this).attr('checked', 'checked')

                exibicao(id);
                alteraLabel();
            });
        }

        if(getElement(elements.adicionarMais)) {
            jQuery(getElement(elements.adicionarMais)).on('click', function () {
                html = jQuery('#add_more').html();
                timestamp = new Date().getTime();
                html = html.replace(new RegExp('new_id', 'g'),  'new_'+timestamp);
                html = html.replace(new RegExp('new_key', 'g'), 'new_'+timestamp);
                jQuery('.multienderecos-box').append(html);
                jQuery('.endereco_ativo').attr('checked', false);
                jQuery('#endereco_new_'+timestamp).attr('checked', 'checked');
                jQuery('#multi-endereco-controla .multienderecos').each(mudaObrigatoriedadeCPFCNPJ);
                exibicao('endereco_new_'+timestamp);
                alteraLabel();
                jQuery('#multi-endereco-controla .multienderecos').each(mudaObrigatoriedadeCPFCNPJ);
                unbindElements(function(){ bindElements() });
            })
        }

        if(getElement(elements.cep1)) {
            jQuery(getElement(elements.cep1)).on('keyup', function () {
                if(jQuery(this).val().length == 5) {
                    jQuery('div#'+jQuery(this).parents('div.multienderecos').attr('id')+' .cep2').trigger('focus');
                    return false;
                }
            })
        }

        if(getElement(elements.cep2)) {
            jQuery(getElement(elements.cep2)).on('blur', function () {
                if(jQuery(this).val().length == 3) {
                    loja   = jQuery('div.multienderecos-box').data('loja');
                    div_id = jQuery(this).parents('div.multienderecos').attr('id');
                    cep    = jQuery('div#'+div_id+' .cep1').val() + jQuery(this).val();
                    jQuery.ajax({
                        type: "GET",
                        url: "/cep.php?loja="+loja+"&cep="+cep+"&return=pipe",
                        success: function(data){
                            ship_data = data.split("|");
                            jQuery('div#'+div_id+' .logradouro').val(ship_data[0]);
                            jQuery('div#'+div_id+' .bairro').val(ship_data[1]);
                            jQuery('div#'+div_id+' .cidade').val(ship_data[2]);
                            jQuery('div#'+div_id+' .estado').val(ship_data[3]);
                            jQuery('div#'+div_id+' .pais').val('Brasil');
                            jQuery('div#'+div_id+' .numero').trigger('focus');
                        }
                    });
                }
            });
        }

        if(getElement(elements.selectPais)) {
            jQuery(getElement(elements.selectPais)).on('change', function () {
                var selectElements = {};
                selectElements.enderecos = jQuery('#multi-endereco-controla .multienderecos');
                selectElements.enderecoContainer = jQuery(this).parents('.multienderecos');
                selectElements.cadastroIntenacionalContainer = selectElements.enderecoContainer.find('.cadastro_internacional');
                selectElements.cadastroNacionalContainer = selectElements.enderecoContainer.find('.cadastro_nacional');
                selectElements.estado = selectElements.enderecoContainer.find('.estado_cliente');
                selectElements.estadoTxt = selectElements.enderecoContainer.find('.estado_cliente2');
                selectElements.bairro = selectElements.enderecoContainer.find('.bairro_cliente');
                selectElements.cadastroLabelPais = selectElements.enderecoContainer.find('.cadastro_label_pais');
                selectElements.cep1 = selectElements.enderecoContainer.find('.cep_1');
                selectElements.cep2 = selectElements.enderecoContainer.find('.cep_2');
                selectElements.cepInternacional = selectElements.enderecoContainer.find('.cep_internacional');

                if (jQuery(this).val() == 'Brasil') {
                    selectElements.cadastroIntenacionalContainer.hide();
                    selectElements.cadastroNacionalContainer.css({'display':'inherit'});
                    selectElements.estadoTxt.val('');
                    selectElements.cepInternacional.val('');
                    selectElements.cadastroLabelPais.each(function(index) {
                        jQuery(this).find('.estrela').text('*');
                    });
                } else {
                    selectElements.cadastroIntenacionalContainer.css({'display':'inherit'});
                    selectElements.cadastroNacionalContainer.hide();
                    selectElements.estado.find('option[value=""]').attr('selected', 'selected');
                    selectElements.cep1.val('');
                    selectElements.cep2.val('');
                    selectElements.cadastroLabelPais.each(function(index) {
                        jQuery(this).find('.estrela').text('');
                    });
                }

                selectElements.enderecos.each(mudaObrigatoriedadeCPFCNPJ);
            });
        }

        if(getElement(elements.excluirEndereco)) {
            jQuery(getElement(elements.excluirEndereco)).on('click', function () {
                strpos = (jQuery(this).data('id') + '').indexOf('new', (0));
                id     = jQuery(this).data('id');
                if(strpos == 0 || id == 0) {
                    jQuery('#content_'+jQuery(this).data('id')).remove();
                } else if(confirm('Deseja realmente excluir este endereço?')) {
                    jQuery.ajax({
                        type: 'GET',
                        url: '/mvc/loja/central/multi_endereco/multi_endereco/remove/loja:'+jQuery('div.multienderecos-box').data('loja')+'/id:'+jQuery(this).data('id'),
                        dataType: 'JSON',
                        success: function(data) {
                            if(data.removido == 1) {
                                jQuery('#content_'+id).remove();
                                jQuery('#multi-endereco-controla .multienderecos').each(mudaObrigatoriedadeCPFCNPJ);
                            }
                        }
                    });
                }
            });
        }
    }

})();

// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', () => {
    const formContato = document.getElementById('form-contato');
    const alerta = document.getElementById('mensagem-alerta');

    if (formContato) {
        formContato.addEventListener('submit', (event) => {
            event.preventDefault(); // Impede o envio padrão do formulário

            // Captura os campos
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            // Validação simples
            if (nome === '' || email === '' || mensagem === '') {
                exibirAlerta('Por favor, preencha todos os campos obrigatórios.', 'erro');
                return;
            }

            if (!validarEmail(email)) {
                exibirAlerta('Por favor, insira um e-mail válido.', 'erro');
                return;
            }

            // Sucesso no envio
            exibirAlerta(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`, 'sucesso');
            formContato.reset();
        });
    }

    // Função auxiliar para validar formato do e-mail
    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // Função para tratar visualmente o alerta na tela
    function exibirAlerta(texto, tipo) {
        alerta.textContent = texto;
        alerta.className = tipo === 'sucesso' ? 'alerta-sucesso' : 'alerta-erro';
        
        // Remove a mensagem após 5 segundos
        setTimeout(() => {
            alerta.textContent = '';
            alerta.className = 'alerta-escondido';
        }, 5000);
    }
});
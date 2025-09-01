// --- CÓDIGO JAVASCRIPT ---

// Seleciona os elementos do HTML com os quais vamos interagir
const cameraBtn = document.getElementById('cameraBtn');
const fileInput = document.getElementById('fileInput');
const previewContainer = document.getElementById('image-preview');

// Adiciona um "ouvinte" de evento ao botão da câmera.
// Quando o botão for clicado, a função dentro dele será executada.
cameraBtn.addEventListener('click', () => {
    // Simula um clique no input de arquivo que está escondido.
    // Isso abre a câmera (no celular) ou o seletor de arquivos (no computador).
    fileInput.click();
});

// Adiciona um "ouvinte" ao input de arquivo.
// Esta função é executada quando o usuário tira uma foto ou seleciona arquivos.
fileInput.addEventListener('change', (event) => {
    
    // Itera sobre cada arquivo que o usuário selecionou.
    // O 'multiple' no HTML permite selecionar mais de um.
    for (const file of event.target.files) {
        
        // Verifica se o arquivo é uma imagem.
        if (file.type.startsWith('image/')) {
            
            // FileReader é um objeto do JavaScript para ler o conteúdo de arquivos.
            const reader = new FileReader();

            // Define o que acontece quando o arquivo for lido com sucesso.
            reader.onload = (e) => {
                // Cria um novo elemento <img> no HTML.
                const img = document.createElement('img');
                
                // A URL da imagem lida é colocada no atributo 'src' da tag <img>.
                img.src = e.target.result;
                
                // Adiciona a nova imagem dentro da div de pré-visualização.
                previewContainer.appendChild(img);
            };

            // Inicia a leitura do arquivo. O resultado será uma URL de dados.
            reader.readAsDataURL(file);
        }
    }
});

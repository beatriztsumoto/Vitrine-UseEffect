import { useState, useEffect } from 'react';
// Passo 5: Importando o CSS Module (supondo que o arquivo exista)
import styles from './Vitrine.module.css';

const Vitrine = () => {
    // Passo 2: Preparação do Ambiente e Estados
    const [produtos, setProdutos] = useState([]); // Inicia como array vazio
    const [carregando, setCarregando] = useState(true); // Inicia como true

    // Passo 3: O Gatilho de Busca (useEffect)
    useEffect(() => {
        // Usamos o fetch para bater na rota da API
        fetch('https://dummyjson.com/products')
            .then((resposta) => resposta.json()) // Converte a resposta para JSON
            .then((dados) => {
                // Atenção ao Passo 1: A API entrega um objeto. Os produtos estão em dados.products
                setProdutos(dados.products);
                // Passo 3 (Feedback Visual): Altera o loading para false após receber os dados
                setCarregando(false);
            })
            .catch((erro) => {
                console.error('Erro ao buscar os produtos:', erro);
                setCarregando(false);
            });
    }, []); // O array vazio [] garante que o fetch ocorra apenas 1 vez, ao montar a tela.

    // Passo 3 (Feedback Visual): Verifica o estado de carregamento
    if (carregando) {
        return <h2>Carregando catálogo... 📦</h2>; // Evita a tela em branco
    }

    // Passo 4: Mapeamento e Exibição
    return (
        <div className={styles.container}>
            <h1>Nossa Vitrine</h1>

            <div className={styles.grid}>
                {/* Usando o .map() para percorrer o array de produtos */}
                {produtos.map((produto) => (
                    // A propriedade 'key' é obrigatória no elemento pai da lista
                    <div key={produto.id} className={styles.card}>
                        <img
                            src={produto.thumbnail}
                            alt={`Imagem do produto ${produto.title}`}
                            className={styles.imagem}
                        />
                        <h3 className={styles.titulo}>{produto.title}</h3>
                        <p className={styles.preco}>R$ {produto.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Vitrine;

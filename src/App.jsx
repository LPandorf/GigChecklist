import './App.css';
import { useState } from 'react';

function ItemChecklist({ item }) {
  const [marcado, setMarcado] = useState(false);

  return (
    <li style={{ margin: '10px 0', fontSize: '18px', whiteSpace: 'pre' }}>
      <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
        <input 
          type="checkbox" 
          checked={marcado}
          onChange={() => setMarcado(!marcado)} 
          style={{ marginRight: '10px', transform: 'scale(1.2)' }} 
        />
        <span className={marcado ? 'texto-riscado' : ''}>
          {item}
        </span>
      </label>
    </li>
  );
}

export default function App() {

  const instrumentos=['Violão', 'Teclado', 'Bateria', 'Baixo', 'Guitarra'];
  const checklistDeAcessorios = {
    'Violão': ['Cabo P10 violão', 'Capotraste', 'Suporte de chão para o violão', 'Corda reserva para violão'],
    'Teclado': ['Cabo P10 (L/R)', 'Pedal de Sustain', 'Fonte de alimentação', 'Estante em X'],
    'Bateria': ['Baquetas', 'Chave de afinação', 'Banco', 'Abafadores de gel'],
    'Baixo': ['Cabo P10 baixo', 'Correia larga', 'Afinador pedal', 'Suporte de chão para o baixo', 'Corda reserva para baixo'],
    'Guitarra': ['Cabo P10 guitarra', 'Pedaleira/Fontes', 'Palhetas', 'Correia', 'Suporte de chão para a guitarra', 'Corda reserva para guitarra']
  };

  const [instrumentoSelecionado, setInstrumentoSelecionado] = useState([]);

  const [qtdMusicos, setQtdMusicos] = useState(1);
  const [qtdVocalistas, setQtdVocalistas] = useState(1);

  const [mostrarResumo, setMostrarResumo] = useState(false);


  const handleClique = (nomeDoInstrumento) => {
    if (instrumentoSelecionado.includes(nomeDoInstrumento)) {
      setInstrumentoSelecionado(
        instrumentoSelecionado.filter((item) => item !== nomeDoInstrumento)
      );
    } else {
      setInstrumentoSelecionado([...instrumentoSelecionado, nomeDoInstrumento]);
    }
  };

  const gerarListaCompleta = () => {
    let listaFinalComTudo = [];
    let microfones=Number(qtdVocalistas);
    let retornoDePalco=qtdMusicos;
    let precisaDePalheta=false;

    instrumentoSelecionado.forEach((instrumento) => {
      listaFinalComTudo.push(`${instrumento}`);
      const acessoriosInstrumento = checklistDeAcessorios[instrumento] || [];
      acessoriosInstrumento.forEach((acessorio) => {
        listaFinalComTudo.push(`${acessorio}`);
      });
      if(instrumento==='Bateria'){
        microfones=microfones+3;
      }
      if(instrumento==='Violão'||instrumento==='Guitarra'){
        precisaDePalheta=true;
      }
    });

    if(precisaDePalheta){
      listaFinalComTudo.push(`Palhetas`);
    }
    if(microfones>0){
      listaFinalComTudo.push(
        `${microfones} microfones`,
        `${microfones} pedestais para microfones`
      );
    }
    
    listaFinalComTudo.push(
      `${retornoDePalco} retornos de palco`,
      `Caixas de som`,
      `Mesa de som`,
      `Luzes de palco`,
      `Kit de emergência (fita isolante, chaves, e outros)`
    );

    return listaFinalComTudo;
  };

  return (
    <>
      <section id="top">
          <div>
            <h1 className="title">GigChecklist</h1>
            <p className="subtitle">
              O checklist para o seu gig
            </p>
          </div>
      </section>

      {/* TELA 1: Seleção de Instrumentos e Botão */}
      {!mostrarResumo ? (
        <>
          <section id="lista">
            <h2>Indique o número total de músicos:</h2>
            <input
              type="number" 
              min="1"
              value={qtdMusicos}
              onChange={(e) => setQtdMusicos(e.target.value)}
              style={{ padding: '6px', width: '55px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc', textAlign: 'center' }}
            />
            <h2>Indique o número total de Vocalistas:</h2>
            <input 
              type="number" 
              min="0"
              value={qtdVocalistas}
              onChange={(e) => setQtdVocalistas(e.target.value)}
              style={{ padding: '6px', width: '55px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc', textAlign: 'center' }}
            />
            <h2>Marque os instrumentos que usará:</h2>
            <ul>
              {instrumentos.map((item, index) => {
                const estaMarcado = instrumentoSelecionado.includes(item);
                return (
                  <li 
                    key={index} 
                    onClick={() => handleClique(item)}
                    className={`instrumentos ${estaMarcado ? 'marcado' : ''}`}
                    style={{ cursor: 'pointer' }}
                  >
                    {item} {estaMarcado && '✓'}
                  </li>
                );
              })}
            </ul>
          </section>

          <section>
            {instrumentoSelecionado.length > 0 && (
              <button 
                className="btn-gerar"
                onClick={() => setMostrarResumo(true)}
              >
                Gerar Checklist ({instrumentoSelecionado.length})
              </button>
            )}
          </section>
        </>
      ) : (
        /* TELA 2: Checklist expandido com as caixas de seleção */
        <section id="resumo">
          <h2>Seu checklist para o show:</h2>
          <ul className="lista-final">
            {gerarListaCompleta().map((item, index) => (
              <ItemChecklist key={index} item={item} />
            ))}
          </ul>

          <button 
            className="btn-voltar" 
            onClick={() => setMostrarResumo(false)}
          >
            Alterar Seleção
          </button>
        </section>
      )}

    </>
  );
}

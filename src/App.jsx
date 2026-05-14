import './App.css';
import { useState } from 'react';

export default function App() {

  const instrumentos=['Violão', 'Teclado', 'Bateria', 'Baixo', 'Guitarra'];
  const checklistDeAcessorios = {
    'Violão': ['Cabo P10', 'Palhetas', 'Capotraste', 'Suporte de chão'],
    'Teclado': ['Cabo P10 (L/R)', 'Pedal de Sustain', 'Fonte de alimentação', 'Estante em X'],
    'Bateria': ['Baquetas', 'Chave de afinação', 'Banco', 'Abafadores de gel'],
    'Baixo': ['Cabo P10 grosso', 'Correia larga', 'Afinador pedal', 'Corda reserva'],
    'Guitarra': ['Cabo P10', 'Pedaleira/Fontes', 'Palhetas', 'Correia']
  };

  const [instrumentoSelecionado, setInstrumentoSelecionado] = useState([]);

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

    instrumentoSelecionado.forEach((instrumento) => {
      listaFinalComTudo.push(`${instrumento}`);
      const acessoriosInstrumento = checklistDeAcessorios[instrumento] || [];
      acessoriosInstrumento.forEach((acessorio) => {
        listaFinalComTudo.push(`${acessorio}`);
      });
    });

    listaFinalComTudo.push(`kit de emergência (fita isolante, chaves, e outros)`)

    return listaFinalComTudo;
  };

  return (
    <>
      <section id="top">
          <div>
            <h1 className="title">GigChecklist</h1>
            <p>
              O checklist para o seu gig
            </p>
          </div>
      </section>

      {/* TELA 1: Seleção de Instrumentos e Botão */}
      {!mostrarResumo ? (
        <>
          <section id="lista">
            <p>Marque os instrumentos que usará:</p>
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
                Gerar Checklist Final ({instrumentoSelecionado.length})
              </button>
            )}
          </section>
        </>
      ) : (
        /* TELA 2: Checklist expandido com as caixas de seleção */
        <section id="resumo">
          <h2>Seu checklist do show:</h2>
          <ul className="lista-final" style={{ listStyle: 'none', padding: 0 }}>
            {gerarListaCompleta().map((item, index) => (
              <li key={index} style={{ margin: '10px 0', fontSize: '18px', whiteSpace: 'pre' }}>
                <label style={{ cursor: 'pointer' }}>
                  <input type="checkbox" style={{ marginRight: '10px', transform: 'scale(1.2)' }} />
                  {item}
                </label>
              </li>
            ))}
          </ul>

          <button 
            className="btn-voltar" 
            onClick={() => setMostrarResumo(false)}
            style={{cursor: 'pointer' }}
          >
            Alterar Seleção
          </button>
        </section>
      )}

    </>
  );
}

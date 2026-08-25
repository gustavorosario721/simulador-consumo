import { useState } from 'react';
import './App.css';

function calcularConsumo(evento) {
  evento.preventDefault();
  if (
    nome.trim() === '' || equipamento.trim() === '' ||
    potencia === '' || horasDia === '' ||
    diasMes === '' || tarifa === ''
  ) {
    setMensagem('Preencha todos os campos.');
    setConsumo(null);
    setCusto(null);
    return;
  }
  if (consumoCalculado <= 30) {
    setClassificacao('Consumo baixo');
  } else if (consumoCalculado <= 100) {
    setClassificacao('Consumo moderado');
  } else {
    setClassificacao('Consumo elevado');
  }

  const potenciaNumero = Number(potencia);
  const horasNumero = Number(horasDia);
  const diasNumero = Number(diasMes);
  const tarifaNumero = Number(tarifa);
  const consumoCalculado =
    (potenciaNumero * horasNumero * diasNumero) / 1000;
  const custoCalculado = consumoCalculado * tarifaNumero;
  setConsumo(consumoCalculado);
  setCusto(custoCalculado);
}

function App() {
  const [nome, setNome] = useState('');
  const [equipamento, setEquipamento] = useState('');
  const [potencia, setPotencia] = useState('');
  const [horasDia, setHorasDia] = useState('');
  const [diasMes, setDiasMes] = useState('');
  const [tarifa, setTarifa] = useState('');
  const [consumo, setConsumo] = useState(null);
  const [custo, setCusto] = useState(null);
  const [classificacao, setClassificacao] = useState('');
  const [mensagem, setMensagem] = useState('')

  return (
    <main>
      <h1>Simulador de Consumo de Energia</h1>
      <p>Descubra quanto um equipamento consome por mês.</p>
      <form onSubmit={calcularConsumo}>
        <div>
          <label htmlFor="nome">Nome do usuário:</label>
          <input
            id="nome"
            type="text"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
          />
        </div>
        <div>
          <label htmlFor="equipamento">Equipamento:</label>
          <input id="equipamento" type="text"
            placeholder="Exemplo: Geladeira"
            value={equipamento}
            onChange={(evento) => setEquipamento(evento.target.value)} />
        </div>
        <div>
          <label htmlFor="potencia">Potência em watts:</label>
          <input id="potencia" type="number" min="1"
            placeholder="Exemplo: 300"
            value={potencia}
            onChange={(evento) => setPotencia(evento.target.value)} />
        </div>
        <div>
          <label htmlFor="potencia">Potência em watts:</label>
          <input id="potencia" type="number" min="1"
            placeholder="Exemplo: 300"
            value={potencia}
            onChange={(evento) => setPotencia(evento.target.value)} />
        </div>
        <div>
          <label htmlFor="horasDia">Horas utilizadas por dia:</label>
          <input id="horasDia" type="number" min="0" max="24" step="0.5"
            value={horasDia}
            onChange={(evento) => setHorasDia(evento.target.value)} />
        </div>
        <div>
          <label htmlFor="diasMes">Dias utilizados no mês:</label>
          <input id="diasMes" type="number" min="1" max="31"
            value={diasMes}
            onChange={(evento) => setDiasMes(evento.target.value)} />
        </div>
        <div>
          <label htmlFor="tarifa">Tarifa de energia por kWh:</label>
          <input id="tarifa" type="number" min="0" step="0.01"
            placeholder="Exemplo: 1.10"
            value={tarifa}
            onChange={(evento) => setTarifa(evento.target.value)} />
        </div>
        <button type="submit">Calcular consumo</button>
      </form>
    </main>
  );
}
export default App;
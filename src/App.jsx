import ServiceCard from "./ServiceCard";

function App() {
  return (
    <div className="container">
      <h1>Nossos Serviços</h1>

      <ServiceCard
  titulo="Desenvolvimento Web"
  descricao="Criação de sites profissionais."
/>

<ServiceCard
  titulo="Tráfego Pago"
  descricao="Gestão de campanhas online."
/>

<ServiceCard
  titulo="Consultoria Digital"
  descricao="Estratégias para negócios."
/> 
    </div>
    
  );
}

export default App;
import React from 'react';

export default function Mision() {
  return (
    <div className="container mt-4">
      <h1 className="text-primary text-center">Las Mejores Gorras Están Aquí!!</h1>
      <h2 className="mt-3 text-center">
        En nuestra tienda de gorras, nos comprometemos a ofrecer productos de alta calidad que reflejen el estilo y personalidad de cada cliente.
      </h2>

      <div className="row justify-content-center mt-5">
    
        <div className="card m-3" style={{ width: '18rem' }}>
          <img src="/gorra.jpg" className="card-img-top" alt="Gorra cool" />
          <div className="card-body">
            <h5 className="card-title">Gorra Edición Especial JC</h5>
            <p className="card-text">
              Diseño único, materiales premium y estilo urbano. ¡Hazla parte de tu colección!
            </p>
            <p className="fw-bold">$1110</p>
            <a href="#" className="btn btn-success">Comprar</a>
          </div>
        </div>

        
        <div className="card m-3" style={{ width: '18rem' }}>
          <img src="/gorraJC.jpg" className="card-img-top" alt="" />
          <div className="card-body">
            <h5 className="card-title">Gorra Edición Limitada JC</h5>
            <p className="card-text">
              Estilo exclusivo, ideal para coleccionistas. ¡Cómprala antes de que se agote!
            </p>
            <p className="fw-bold">$1150</p>
            <a href="#" className="btn btn-success">Comprar</a>
          </div>
        </div>
      </div>
    </div>
  );
}
<footer>
    <div class= "container-fluid bg-dark p-5" >

    </div>
</footer>
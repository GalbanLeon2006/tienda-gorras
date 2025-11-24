import React from 'react'

export default function Vision() {
  return (
  <div className="container mt-4">
      <h1 className="text-primary text-center">Nuestras Colaboraciones</h1>
      <h2 className="mt-3 text-center">
           En Este Apartado Encontraras las Mejores Colaboraciones que Tenemos
      </h2>
      
 
      <div className="row justify-content-center mt-5">
    
        <div className="card m-3" style={{ width: '18rem' }}>
          <img src="/gorraCT.jpg" className="card-img-top" alt="Gorra cool" />
          <div className="card-body">
            <h5 className="card-title">Gorra Edición Especial CT</h5>
            <p className="card-text">
              Diseño único, Corrido Tumbado De Naranael Cano
            </p>
            <p className="fw-bold">$3500</p>
            <a href="#" className="btn btn-success">Comprar</a>
          </div>
        </div>

        
        <div className="card m-3" style={{ width: '18rem' }}>
          <img src="/gorraneton.jpg" className="card-img-top" alt="" />
          <div className="card-body">
            <h5 className="card-title">Gorra Edición Limitada Neton vega</h5>
            <p className="card-text">
              Un Diseño Exclusivo, ideal Para Fans de Corridos. ¡Cómprala antes de que se agote!
            </p>
            <p className="fw-bold">$2700</p>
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


const LandingPage = () => {
    return (
      <div className="text-center">
        <h1>Bienvenido</h1>
        <p className="lead">Encuentra las mejores propiedades para tu hogar o inversión.</p>
        <div className="row">
          <div className="col-md-4">
            <img src="https://via.placeholder.com/300" alt="Propiedad 1" className="img-fluid" />
            <h3>Propiedad 1</h3>
            <p>$100,000</p>
          </div>
          <div className="col-md-4">
            <img src="https://via.placeholder.com/300" alt="Propiedad 2" className="img-fluid" />
            <h3>Propiedad 2</h3>
            <p>$200,000</p>
          </div>
          <div className="col-md-4">
            <img src="https://via.placeholder.com/300" alt="Propiedad 3" className="img-fluid" />
            <h3>Propiedad 3</h3>
            <p>$300,000</p>
          </div>
        </div>
      </div>
    );
  };
  
  export default LandingPage;

function Films() {

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">1000 film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."

        />

        <button className="btn btn-outline-secondary">
          Effacer
        </button>
      </div>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {produits.map((films) => (
          <div
            key={films.id}
            className="bg-white p-4 shadow-sm border border-slate-200 rounded-xl"
          >

            <p className="text-green-600 text-xs font-semibold mb-2">
              {films.titre}
            </p>

            <h2 className="font-bold text-slate-900 mb-2">
              {films.realisateur}
            </h2>

            <p className="text-slate-600 text-sm mb-4">
              {films.annee}
            </p>
             <p className="text-slate-600 text-sm mb-4">
              {films.genre}
            </p>
             <p className="text-slate-600 text-sm mb-4">
              {films.note}
            </p>
             <p className="text-slate-600 text-sm mb-4">
              {films.image}
            </p>

            <Link
  to={`/catalogue/${films.id}`}
  className="block text-center bg-slate-900 text-white w-full py-2 rounded-lg"
>
  Voir les détails
</Link>
          </div>
        ))}

      </div>
}
export default Films;
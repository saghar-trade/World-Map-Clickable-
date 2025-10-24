import React from "react";

export default function Info({ info }) {
  if (!info) {
    return null;
  }
  return (
    <div className="card">
      {info.flag && <img className="card-img-top" src={info.flag} alt="Flag" />}
      <ul className="list-group list-group-flush">
        <li className="list-group-item">Capital: {info.capital}</li>
        <li className="list-group-item">Official languages:{info.language}</li>
        <li className="list-group-item">Population: {info.population}</li>
        {info.currency && (
          <li className="list-group-item">Currency: {info.currency}</li>
        )}
      </ul>
    </div>
  );
}

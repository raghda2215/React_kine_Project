import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import './FactureStatistics.css';

const FactureStatistics = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/api/factures')
      .then(response => {
        const factures = response.data;
        const groupedData = groupByAmountRange(factures);

        setChartData({
          labels: Object.keys(groupedData),
          datasets: [
            {
              label: 'Nombre de factures',
              data: Object.values(groupedData),
              backgroundColor: 'rgba(54, 162, 235, 0.6)',
              borderColor: 'rgba(54, 162, 235, 1)',
              borderWidth: 1,
            },
          ],
        });
      })
      .catch(error => console.error('Erreur lors de la récupération des données', error));
  }, []);

  const groupByAmountRange = (factures) => {
    const ranges = {
      '0-100': 0,
      '101-500': 0,
      '501-1000': 0,
      '1001+': 0,
    };

    factures.forEach(facture => {
      if (facture.montant <= 100) {
        ranges['0-100']++;
      } else if (facture.montant <= 500) {
        ranges['101-500']++;
      } else if (facture.montant <= 1000) {
        ranges['501-1000']++;
      } else {
        ranges['1001+']++;
      }
    });
    return ranges;
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Statistiques des factures par montant</h2>
      </div>
      <div className="dashboard-content">
        {chartData ? <Bar data={chartData} /> : <p>Chargement des données...</p>}
      </div>
    </div>
  );
};

export default FactureStatistics;
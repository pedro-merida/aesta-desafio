import React, { useEffect, useState } from 'react';
import api from "../../api.js";
import { LineChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Line } from 'recharts';

const LineChartComponent = ({ isAnimationActive = true }) => {
  const [dataChart, setDataChart] = useState([]);

  {/* Se obtienen los datos del backend */}
  const fetchDataChart = async () => {
    try {
      const response = await api.get('/api/chart-data');
      setDataChart(response.data);
    } catch (error) {
      console.error("Error fetching data", error);
    }
  };

  useEffect(() => {
    fetchDataChart();
  }, []);

  return (
    <LineChart
    style={{ width: '100%', maxWidth: '900px', maxHeight: '70vh', aspectRatio: 1.618 }}
    responsive
    data={dataChart}
    margin={{
      top: 5,
      right: 30,
      left: 30,
      bottom: 5,
    }}
  >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="day" tick={{ fontSize: 14 }} />
    <YAxis width={1} tick={{ fontSize: 14 }} />
    <Tooltip />
    <Line type="monotone" dataKey="value" name="Ventas" stroke="#8884d8" isAnimationActive={isAnimationActive} />
  </LineChart>
  );
};

export default LineChartComponent;

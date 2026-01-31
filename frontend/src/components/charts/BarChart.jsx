import { BarChart, Legend, XAxis, YAxis, CartesianGrid, Tooltip, Bar } from 'recharts';

const data = [
  {
    day: 'Lunes',
    hombres: 2,
    mujeres: 0,
  },
  {
    day: 'Martes',
    hombres: 3,
    mujeres: 1,
  },
  {
    day: 'Miércoles',
    hombres: 4,
    mujeres: 3,
  },
  {
    day: 'Jueves',
    hombres: 4,
    mujeres: 6,
  },
  {
    day: 'Viernes',
    hombres: 12,
    mujeres: 9,
  },
  {
    day: 'Sábado',
    hombres: 13,
    mujeres: 10,
  },
  {
    day: 'Domingo',
    hombres: 8,
    mujeres: 10,
  },
];

const BarChartComponent = ({ isAnimationActive = true }) => (
  <BarChart style={{ width: '100%', maxWidth: '900px', maxHeight: '70vh', aspectRatio: 1.618 }} responsive data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="day" minTickGap={2} tick={{ fontSize: 14 }} />
    <YAxis width={12} tick={{ fontSize: 14 }} />
    <Legend
      verticalAlign="bottom"
      align="center"
      iconSize={14}
      wrapperStyle={{
        paddingBottom: 'clamp(6px, 1.5vw, 10px)',
        fontSize: 'clamp(12px, 2.5vw, 14px)',
        lineHeight: '14px'
      }}
    />
    <Tooltip />
    <Bar dataKey="hombres" name="Hombres" fill="#8884d8" isAnimationActive={isAnimationActive} />
    <Bar dataKey="mujeres" name="Mujeres" fill="#fe6565" isAnimationActive={isAnimationActive} />
  </BarChart>
);

export default BarChartComponent;

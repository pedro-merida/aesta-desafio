import { RadarChart, Radar, PolarAngleAxis, PolarRadiusAxis, Legend, PolarGrid, Tooltip } from 'recharts';

const data = [
  {
    subject: 'Pan',
    A: 120,
    fullMark: 160,
  },
  {
    subject: 'Arroz',
    A: 115,
    fullMark: 160,
  },
  {
    subject: 'Vinagre',
    A: 52,
    fullMark: 160,
  },
  {
    subject: 'Atún',
    A: 99,
    fullMark: 160,
  }
];

const getFontSizeAngle = () => {
  if (window.innerWidth < 640) return 14;   // mobile
  if (window.innerWidth <= 1024) return 11; // tablet
  return 14;                               // desktop
};

const getFontSizeRadius = () => {
  if (window.innerWidth < 640) return 14;   // mobile
  if (window.innerWidth <= 1024) return 10; // tablet
  return 14;                               // desktop
};

export const RadarChartComponent = ({ isAnimationActive = true }) => (
  <RadarChart style={{ width: '100%', maxWidth: '900px', maxHeight: '80vh', aspectRatio: 1.618 }} responsive data={data}>
    <PolarGrid />
    <PolarAngleAxis dataKey="subject" tick={{ fontSize: getFontSizeAngle() }} />
    <PolarRadiusAxis angle={0} domain={[0, 160]}  tick={{ fontSize: getFontSizeRadius(), fill: '#898989' }}/>
    <Radar
      name="Ventas"
      dataKey="A"
      stroke="#8884d8"
      fill="#8884d8"
      fillOpacity={0.6}
      isAnimationActive={isAnimationActive}
    />
    <Tooltip />
  </RadarChart>
);
export default RadarChartComponent;
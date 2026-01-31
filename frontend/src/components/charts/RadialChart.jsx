import { RadialBarChart, RadialBar, Legend, Tooltip, PolarAngleAxis } from 'recharts';

const data = [
  {
    name: 'Pan',
    uv: 40,
    pv: 25,
    fill: '#8884d8',
  },
  {
    name: 'Arroz',
    uv: 55,
    pv: 30,
    fill: '#22c55e',
  },
  {
    name: 'Vinagre',
    uv: 78,
    pv: 34,
    fill: '#f59e0b',
  },
  {
    name: 'Atún',
    uv: 72,
    pv: 32,
    fill: '#fe6565',
  }
];

const style = {
  top: '50%',
  right: 0,
  transform: 'translate(0, -50%)',
  lineHeight: '20px',
  fontSize: 'clamp(12px, 2.5vw, 16px)',
  paddingLeft: 'clamp(8px, 2vw, 16px)'
};

const RadialBarChartComponent = () => {
  return (
    <RadialBarChart
      style={{ width: '100%', maxWidth: '900px', maxHeight: '80vh', aspectRatio: 1.618 }}
      responsive
      cx="40%"
      innerRadius="20%"
      outerRadius="90%"
      barSize={25}
      data={data}
      startAngle={90}
      endAngle={-270}
    >
      <PolarAngleAxis
        type="number"
        domain={[0, 100]}
        tick={false}
      />
      <RadialBar 
        label={{ fill: '#fff', position: 'insideStart', fontSize: 12, formatter: (value) => `${value}%` }}
        background 
        dataKey="uv" 
      />
      <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={style} />
      <Tooltip
        formatter={(value, name, props) => [props.payload.pv, 'Total']}
        labelFormatter={(label, payload) => payload?.[0]?.payload?.name}
      />
    </RadialBarChart>
  );
};

export default RadialBarChartComponent;

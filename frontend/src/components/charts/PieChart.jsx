import { Pie, PieChart, Tooltip, Cell, Legend } from 'recharts';

const COLORS = ['#8884d8', '#22c55e', '#f59e0b', '#fe6565'];
const RADIAN = Math.PI / 180;

const data = [
  { name: 'Pan', value: 15 },
  { name: 'Arroz', value: 10 },
  { name: 'Vinagre', value: 4 },
  { name: 'Atún', value: 8 },
];

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  value,
}) => {
  if (
    cx == null ||
    cy == null ||
    innerRadius == null ||
    outerRadius == null
  ) {
    return null;
  }

  const radius =
    innerRadius + (outerRadius - innerRadius) * 0.5;

  const x =
    cx + radius * Math.cos(-midAngle * RADIAN);
  const y =
    cy + radius * Math.sin(-midAngle * RADIAN);

  const fontSize = Math.max(
    10,                      // mínimo legible
    Math.min(18, outerRadius * 0.14) // máximo razonable
  );

  return (
    <text
      x={x}
      y={y}
      fill="#fff"
      fontSize={fontSize}
      fontWeight="bold"
      textAnchor="middle"
      dominantBaseline="middle"
    >
      {value}
    </text>
  );
};

export default function PieChartComponent({
  isAnimationActive = true,
  defaultIndex,
}) {
  return (
    <PieChart
      style={{ width: '100%', maxWidth: '900px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
    >
      <Pie
        data={data}
        margin={{ bottom: 24 }}
        paddingBottom={20}
        labelLine={false}
        dataKey="value"
        cx="50%"
        cy="50%"
        innerRadius="40%"
        outerRadius="90%"
        fill="#8884d8"
        label={renderCustomizedLabel}
        isAnimationActive={isAnimationActive}
      >
        {data.map((entry, index) => (
            <Cell
            key={`cell-${index}`}
            fill={COLORS[index % COLORS.length]}
            />
        ))}
      </Pie>
      <Legend
        verticalAlign="bottom"
        align="center"
        iconSize={10}
        wrapperStyle={{
          paddingBottom: 'clamp(6px, 1.5vw, 10px)',
          fontSize: 'clamp(12px, 2.5vw, 14px)',
          lineHeight: '12px'
        }}
      />
      <Tooltip defaultIndex={defaultIndex} />
    </PieChart>
  );
}
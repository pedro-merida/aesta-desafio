import { ResponsiveContainer, SunburstChart, Tooltip } from 'recharts';

const hierarchy = {
  name: 'Root',
  value: 37,
  children: [
    {
      name: 'Pan',
      fill: '#8884d8',
      value: 15,
      children: [
        {
          name: 'Marca A',
          value: 10,
        },
        {
          name: 'Marca B',
          value: 3,
        },
        {
          name: 'Marca C',
          value: 2,
        },
      ],
    },
    {
      name: 'Arroz',
      fill: '#22c55e',
      value: 10,
      children: [
        {
          name: 'Marca A',
          value: 5,
        },
        {
          name: 'Marca B',
          value: 5,
        },
      ],
    },
    {
      name: 'Vinagre',
      fill: '#f59e0b',
      value: 4,
      children: [
        {
          name: 'Marca A',
          value: 2,
        },
        {
          name: 'Marca B',
          value: 1,
        },
        {
          name: 'Marca C',
          value: 1,
        },
      ],
    },
    {
      name: 'Atún',
      fill: '#F4A261',
      value: 8,
      children: [
        { name: 'Marca A', value: 6 },
        { name: 'Marca B', value: 2 },
      ],
    }
  ],
};
// #endregion

export default function SunburstChartExample() {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: 900,
        aspectRatio: '1.618', // mantiene proporción
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <SunburstChart
          data={hierarchy}
          startAngle={90}
          endAngle={360}
        >
          <Tooltip />
        </SunburstChart>
      </ResponsiveContainer>
    </div>
  );
}
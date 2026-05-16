import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { name: 'Jan', users: 40 },
  { name: 'Feb', users: 55 },
  { name: 'Mar', users: 70 },
  { name: 'Apr', users: 65 },
];

function ChartBox() {
  return (
    <div>
      <h2>User Analytics</h2>
      <BarChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray='3 3' />
        <XAxis dataKey='name' />
        <YAxis />
        <Tooltip />
        <Bar dataKey='users' fill='#3498db' />
      </BarChart>
    </div>
  );
}

export default ChartBox;
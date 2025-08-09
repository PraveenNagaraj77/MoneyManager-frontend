// src/components/IncomeOverView.jsx

import React, { useEffect, useState } from 'react';
import prepareIncomeLineChartData from '../../util/prepareIncomeLineChartData';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import CustomLineChart from './CustomLineChart';

const IncomeOverView = ({ transactions }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareIncomeLineChartData(transactions);
    console.log(result)
    setChartData(result);
  }, [transactions]);

  return (
    <div className='bg-white p-6 rounded-xl shadow-md'>
      <div className='flex items-center justify-between'>
        <div>
          <h5 className='text-lg font-medium'>Income Overview</h5>
          <p className='text-xs text-gray-400 mt-0.5'>
            Track your earnings over time and analyze your income trends.
          </p>
        </div>
      </div>

      <div className='mt-6 h-[300px]'>
        <CustomLineChart data={chartData} />
      </div>
    </div>
  );
};

export default IncomeOverView;

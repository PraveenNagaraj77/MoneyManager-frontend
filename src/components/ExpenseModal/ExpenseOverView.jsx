// src/components/ExpenseOverView.jsx

import React, { useEffect, useState } from 'react';
import prepareExpenseLineChartData from '../../util/prepareExpenseLineChartData';
import CustomLineChart from './CustomLineChartExpense';

const ExpenseOverView = ({ transactions }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareExpenseLineChartData(transactions);
    console.log(result);
    setChartData(result);
  }, [transactions]);

  return (
    <div className='bg-white p-6 rounded-xl shadow-md'>
      <div className='flex items-center justify-between'>
        <div>
          <h5 className='text-lg font-medium'>Expense Overview</h5>
          <p className='text-xs text-gray-400 mt-0.5'>
            Monitor your spending habits and analyze your expense trends.
          </p>
        </div>
      </div>

      <div className='mt-6 h-[300px]'>
        <CustomLineChart data={chartData} />
      </div>
    </div>
  );
};

export default ExpenseOverView;

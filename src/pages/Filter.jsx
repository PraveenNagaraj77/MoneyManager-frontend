import React, { useState } from 'react';
import Dashboard from '../components/Dashboard';
import { Search, XCircle } from 'lucide-react';
import axiosConfig from '../util/axiosConfig';
import { API_ENDPONTS } from '../util/apiEndpoints';
import { toast } from 'react-hot-toast';

const Filter = () => {
  const [type, setType] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [keyword, setKeyword] = useState('');
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split('T')[0]; // yyyy-mm-dd

  const validateDates = () => {
    if ((startDate && !endDate) || (!startDate && endDate)) {
      toast.error('Please select both start and end dates.');
      return false;
    }

    if (startDate > endDate) {
      toast.error('Start date cannot be after end date.');
      return false;
    }

    if (startDate > today || endDate > today) {
      toast.error('Dates cannot be in the future.');
      return false;
    }

    return true;
  };

  const handleSearch = async () => {
    if (!validateDates()) return;

    const payload = {
      type,
      startDate,
      endDate,
      keyword,
      sortField,
      sortOrder,
    };

    setLoading(true);
    try {
      const res = await axiosConfig.post(API_ENDPONTS.APPLY_FILTERS, payload);
      setTransactions(res.data);
      toast.success('Transactions filtered successfully.');
    } catch (error) {
      console.error('Error fetching filtered data:', error);
      toast.error('Failed to fetch data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setType('');
    setStartDate('');
    setEndDate('');
    setKeyword('');
    setSortField('');
    setSortOrder('');
    setTransactions([]);
    toast.success('Filters cleared.');
  };

  return (
    <Dashboard activeMenu="Filters">
      <div className="p-6 space-y-6">
        <h2 className="text-2xl font-bold">Filter Transactions</h2>

        {/* Filter Controls */}
        <div className="bg-white rounded-lg shadow p-4 flex flex-wrap gap-4 items-end">
          <div className="flex flex-col text-sm">
            <label>Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="border rounded px-3 py-2 text-sm w-[150px]"
            >
              <option value="">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="flex flex-col text-sm">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border rounded px-3 py-2 text-sm w-[160px]"
              max={today}
            />
          </div>

          <div className="flex flex-col text-sm">
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border rounded px-3 py-2 text-sm w-[160px]"
              max={today}
            />
          </div>

          <div className="flex flex-col text-sm">
            <label>Sort By</label>
            <select
              value={sortField}
              onChange={(e) => setSortField(e.target.value)}
              className="border rounded px-3 py-2 text-sm w-[150px]"
            >
              <option value="">None</option>
              <option value="amount">Amount</option>
              <option value="date">Date</option>
              <option value="description">Description</option>
            </select>
          </div>

          <div className="flex flex-col text-sm">
            <label>Order</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border rounded px-3 py-2 text-sm w-[120px]"
            >
              <option value="">None</option>
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
          </div>

          <div className="flex flex-col text-sm flex-1 min-w-[200px]">
            <label>Search</label>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search name or category..."
              className="border rounded px-3 py-2 text-sm w-full"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Search className="w-4 h-4" />
              {loading ? 'Searching...' : 'Search'}
            </button>
            <button
              onClick={clearFilters}
              className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400 flex items-center gap-1"
            >
              <XCircle className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>

        {/* Result Section */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Results</h3>
          {loading ? (
            <p className="text-gray-500 text-sm">Loading...</p>
          ) : transactions.length > 0 ? (
            <ul className="space-y-2">
              {transactions.map((item) => (
                <li
                  key={item.id}
                  className="border p-4 rounded-md flex justify-between items-center text-sm bg-white shadow"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon || '💰'}</span>
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-xs text-gray-600">
                        {item.categoryName} | ₹{item.amount}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-xs text-gray-500">
                    <p>{item.date}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">No transactions found.</p>
          )}
        </div>
      </div>
    </Dashboard>
  );
};

export default Filter;

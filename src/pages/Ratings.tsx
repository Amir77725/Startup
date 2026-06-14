import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend } from
'recharts';
import {
  TrendingUp,
  DollarSign,
  Activity,
  Briefcase,
  Sparkles,
  ChevronRight } from
'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../utils/translations';
import {
  mockGrowthData,
  mockDistributionData,
  mockPerformanceData,
  mockRankings } from
'../utils/mockData';
import { BusinessRanking } from '../utils/types';
import { AnalyticsModal } from '../components/AnalyticsModal';
import { useScreenInit } from '../useScreenInit';
const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#8B5CF6', '#EC4899'];
export function Ratings() {
  useScreenInit();
  const { language } = useLanguage();
  const t = (key: string) => translations[language][key] || key;
  const [selectedBusiness, setSelectedBusiness] =
  useState<BusinessRanking | null>(null);
  const [activeTab, setActiveTab] = useState<'Top' | 'Rising' | 'Risk'>('Top');
  const filteredRankings = mockRankings.filter((r) => r.status === activeTab);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-tez-slate mb-2">
          {t('ratings.title')}
        </h1>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-tez-light">
          
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-50 rounded-xl text-tez-emerald">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <p className="text-tez-gray text-sm font-medium mb-1">
            {t('ratings.kpi.invested')}
          </p>
          <p className="text-2xl font-bold text-tez-slate">350,000,000 UZS</p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-tez-light">
          
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-50 rounded-xl text-tez-emerald">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <p className="text-tez-gray text-sm font-medium mb-1">
            {t('ratings.kpi.profit')}
          </p>
          <p className="text-2xl font-bold text-tez-emerald">+42,500,000 UZS</p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2
          }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-tez-light">
          
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-50 rounded-xl text-blue-500">
              <Activity className="w-6 h-6" />
            </div>
          </div>
          <p className="text-tez-gray text-sm font-medium mb-1">
            {t('ratings.kpi.roi')}
          </p>
          <p className="text-2xl font-bold text-tez-slate">18.5%</p>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.3
          }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-tez-light">
          
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-50 rounded-xl text-purple-500">
              <Briefcase className="w-6 h-6" />
            </div>
          </div>
          <p className="text-tez-gray text-sm font-medium mb-1">
            {t('ratings.kpi.active')}
          </p>
          <p className="text-2xl font-bold text-tez-slate">12</p>
        </motion.div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-light lg:col-span-2">
          <h3 className="text-lg font-semibold text-tez-slate mb-6">
            {t('ratings.charts.growth')}
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockGrowthData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#6B7280'
                  }}
                  dy={10} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#6B7280'
                  }}
                  tickFormatter={(val) => `${val / 1000000}M`}
                  dx={-10} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [
                  `${value.toLocaleString()} UZS`,
                  'Invested']
                  } />
                
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: '#10B981',
                    strokeWidth: 2,
                    stroke: '#fff'
                  }}
                  activeDot={{
                    r: 6
                  }} />
                
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-light">
          <h3 className="text-lg font-semibold text-tez-slate mb-6">
            {t('ratings.charts.distribution')}
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value">
                  
                  {mockDistributionData.map((entry, index) =>
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]} />

                  )}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }} />
                
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 & AI Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-tez-light lg:col-span-2">
          <h3 className="text-lg font-semibold text-tez-slate mb-6">
            {t('ratings.charts.performance')}
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={mockPerformanceData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5
                }}>
                
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB" />
                
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#6B7280'
                  }}
                  dy={10} />
                
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: '#6B7280'
                  }}
                  dx={-10} />
                
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  cursor={{
                    fill: '#F5F7FA'
                  }} />
                
                <Legend iconType="circle" />
                <Bar
                  dataKey="expected"
                  name="Expected %"
                  fill="#9CA3AF"
                  radius={[4, 4, 0, 0]} />
                
                <Bar
                  dataKey="actual"
                  name="Actual %"
                  fill="#10B981"
                  radius={[4, 4, 0, 0]} />
                
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl shadow-sm text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-tez-emerald" />
              <h3 className="text-lg font-semibold">
                {t('ratings.forecast.title')}
              </h3>
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-slate-400 text-sm mb-1">
                  {t('ratings.forecast.projected')}
                </p>
                <p className="text-2xl font-bold text-white">4,250,000 UZS</p>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-1">
                  {t('ratings.forecast.earnings')}
                </p>
                <p className="text-xl font-semibold text-tez-emerald">
                  +12.5% YoY
                </p>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-2">
                  {t('ratings.forecast.trends')}
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <TrendingUp className="w-4 h-4 text-tez-emerald" />
                  <span>Manufacturing sector showing strong growth</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rankings */}
      <div className="bg-white rounded-2xl shadow-sm border border-tez-light overflow-hidden">
        <div className="p-6 border-b border-tez-light">
          <h3 className="text-lg font-semibold text-tez-slate mb-4">
            {t('ratings.rankings.title')}
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {(['Top', 'Rising', 'Risk'] as const).map((tab) =>
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-tez-slate text-white' : 'bg-tez-light text-tez-gray hover:bg-gray-200'}`}>
              
                {t(`ratings.rankings.${tab.toLowerCase()}`)}
              </button>
            )}
          </div>
        </div>

        <div className="divide-y divide-tez-light">
          {filteredRankings.map((business) =>
          <div
            key={business.id}
            onClick={() => setSelectedBusiness(business)}
            className="p-4 sm:p-6 flex items-center justify-between hover:bg-tez-light cursor-pointer transition-colors group">
            
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-tez-slate font-bold">
                  {business.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-tez-slate">
                    {business.name}
                  </h4>
                  <div className="flex items-center gap-2 text-sm mt-1">
                    <span className="text-yellow-500">★ {business.rating}</span>
                    <span className="text-tez-gray">•</span>
                    <span
                    className={
                    business.returnPercentage > 0 ?
                    'text-tez-emerald' :
                    'text-tez-gray'
                    }>
                    
                      {business.returnPercentage}%{' '}
                      {t('ratings.analytics.return')}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-tez-gray group-hover:text-tez-slate transition-colors" />
            </div>
          )}
          {filteredRankings.length === 0 &&
          <div className="p-8 text-center text-tez-gray">
              No businesses found in this category.
            </div>
          }
        </div>
      </div>

      <AnalyticsModal
        isOpen={!!selectedBusiness}
        onClose={() => setSelectedBusiness(null)}
        business={selectedBusiness} />
      
    </div>);

}
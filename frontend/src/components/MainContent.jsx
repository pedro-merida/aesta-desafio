import { useState } from 'react'

import LineChartComponent from './charts/LineChart'
import BarChartComponent from './charts/BarChart'
import PieChartComponent from './charts/PieChart'
import RadialBarChartComponent from './charts/RadialChart'
import RadarChartComponent from './charts/RadarChart'
import SunburstChartComponent from './charts/SunBurstChart'

function MainContent({ sidebarOpen, setSidebarOpen }) {

    return (
        <main className='flex-1'>

            {/* Header para dispositivos móviles */}
            <header className='bg-white flex justify-between p-4 lg:hidden'>
                <button className='p-2 text-xl font-bold lg:hidden' onClick={() => setSidebarOpen(true)}>☰</button>
            </header>

            {/* Contenido de la página */}
            <h1 className='p-4 text-4xl text-bold'>
                Gráficos
            </h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-4 gap-4'>

                {/* Gráfico de lineas (ventas semanales) */}
                <div className='bg-white p-6 shadow-lg rounded-lg'>
                    <h3 className='text-lg lg:text-base font-bold pb-4'>Ventas totales semanales</h3>
                    <LineChartComponent/>
                </div>

                {/* Gráfico de barras (ventas semanales por género) */}
                <div className='bg-white p-6 shadow-lg rounded-lg'>
                    <h3 className='text-lg lg:text-base font-bold pb-4'>Ventas totales semanales por género</h3>
                    <BarChartComponent/>
                </div>

                {/* Gráfico de torta (ventas semanales por producto) */}
                <div className='bg-white p-6 shadow-lg rounded-lg'>
                    <h3 className='text-lg lg:text-base font-bold pb-4'>Ventas semanales por producto</h3>
                    <PieChartComponent/>
                </div>

                {/* Gráfico radial (stock demanal restante por producto) */}
                <div className='bg-white p-6 shadow-lg rounded-lg'>
                    <h3 className='text-lg lg:text-base font-bold pb-4'>Stock semanal restante por producto</h3>
                    <RadialBarChartComponent/>
                </div>

                {/* Gráfico de radar (ventas mensuales por producto) */}
                <div className='bg-white p-6 shadow-lg rounded-lg'>
                    <h3 className='text-lg lg:text-base font-bold pb-4'>Ventas mensuales por producto</h3>
                    <RadarChartComponent/>
                </div>

                {/* Gráfico de sunburst (ventas semanales por marca) */}
                <div className='bg-white p-6 shadow-lg rounded-lg'>
                    <h3 className='text-lg lg:text-base font-bold pb-4'>Ventas semanales por marca</h3>
                    <SunburstChartComponent/>
                </div>

            </div>
        </main>
    )
}

export default MainContent
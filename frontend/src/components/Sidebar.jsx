import { useState } from 'react'

function Sidebar({ sidebarOpen, setSidebarOpen }) {
    const navItems = [
        { name: "Gráficos", icon: "📈"}
    ]

    return (
        <div className={`fixed bg-white w-64 h-screen shadow z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${sidebarOpen ? "translate-x-0" : "-translate-x-64"} lg:translate-x-0 lg:static`}>

            {/* Header del Sidebar */}
            <div className='p-6 lg:p-5.5 flex justify-between border-b border-gray-300'>
                <div className='flex items-center gap-3'>
                    <div className='w-9 h-9 rounded-full bg-green-400 flex items-center justify-center text-white font-bold text-lg'>
                    A
                    </div>
                    <div className='text-xl font-bold'>AESTA desafio</div>
                </div>
                <button className='lg:hidden px-2.5 rounded-full bg-gray-100' onClick={() => setSidebarOpen(false)}>X</button>
            </div>

            {/* Cuerpo del Sidebar */}
            <div className='flex flex-col flex-1'>

                {/* Opciones de navegación */}
                <div className='p-4 space-y-2'>
                    {navItems.map(item => {
                        return (
                            <div className='flex items-center p-2 cursor-pointer hover:bg-gray-200 rounded-lg transition-colors'>
                                <div className='text-xl pr-2'>{item.icon}</div>
                                <div className='text-xl'>{item.name}</div>
                            </div>
                        )
                    })}
                </div>
                
                {/* Footer del Sidebar con el usuario */}
                <div className='mt-auto p-4 border-t border-gray-300'>
                    <div className='flex items-center py-2'>
                        <div className='text-md px-3'>user.name@email.com</div>
                        <div className='w-9 h-9 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold text-lg'>
                        U
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    )
}

export default Sidebar

const PageHeader = ({title, description, icon, children}) => {
  return (
         <div className='flex flex-col lg:flex-row lg:items-center justify-between space-y-4 mb-5'>
            <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-primary text-2xl text-white">
                    {icon}
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
                    {title || ''}
                  </h2>
                  <p className="lg:text-sm text-xs  text-slate-700">
                    {description || ''}
                  </p>
                </div>
              </div>
              {children}
          </div>
  )
}

export default PageHeader

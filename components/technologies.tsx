import React from 'react'
import { 
  SiHtml5, 
  SiCss3, 
  SiJavascript, 
  SiTypescript, 
  SiReact, 
  SiNextdotjs, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiExpress, 
  SiPostgresql, 
  SiMongodb,
  SiFigma,
  SiVercel,
  SiPostman,
  SiGit,
  SiGithub,
  SiAmazonwebservices
} from 'react-icons/si'

function Technologies() {
  const technologies = [
    { name: 'JavaScript', icon: <SiJavascript className="text-lg text-yellow-400" /> },
    // { name: 'HTML', icon: <SiHtml5 className="text-lg text-orange-500" /> },
    // { name: 'CSS', icon: <SiCss3 className="text-lg text-blue-500" /> },
    { name: 'TypeScript', icon: <SiTypescript className="text-lg text-blue-600" /> },
    { name: 'AWS', icon: <SiAmazonwebservices className="text-lg text-yellow-500" /> },
    { name: 'React', icon: <SiReact className="text-lg text-cyan-400" /> },
    { name: 'Next.js', icon: <SiNextdotjs className="text-lg text-white" /> },
    { name: 'Node.js', icon: <SiNodedotjs className="text-lg text-green-600" /> },
    { name: 'Express.js', icon: <SiExpress className="text-lg text-gray-400" /> },
    { name: 'PostgreSQL', icon: <SiPostgresql className="text-lg text-blue-700" /> },
    { name: 'MongoDB', icon: <SiMongodb className="text-lg text-green-500" /> },
    { name: 'Figma', icon: <SiFigma className="text-lg text-purple-500" /> },
    { name: 'Git', icon: <SiGit className="text-lg text-orange-500" /> },
    { name: 'Vercel', icon: <SiVercel className="text-lg text-white" /> },
    { name: 'Postman', icon: <SiPostman className="text-lg text-orange-400" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-lg text-cyan-500" /> },
    { name: 'GitHub', icon: <SiGithub className="text-lg " /> },
  ]

  return (
    <div className='pt-5 text-white'>
        <h1 className='text-3xl font-bold mb-8'>Technologies</h1>
        
        <div className='flex flex-wrap gap-4'>
          {technologies.map((tech) => (
            <div 
              key={tech.name}
              className='flex items-center justify-center gap-3 px-[15px] py-[6px] bg-[#242323] rounded-[7px] hover:bg-gray-700 transition-colors duration-200 cursor-pointer border-dashed border-gray-400 border-1'
            >
              {tech.icon}
              <span className='text-sm'>{tech.name}</span>
            </div>
          ))}
        </div>
    </div>
  )
}

export default Technologies
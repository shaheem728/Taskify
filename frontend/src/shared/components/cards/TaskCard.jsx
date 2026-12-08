import React, { useContext } from 'react'
import Progress from '@/shared/components/task/Progress';
// import AvatarGroup from '@/shared/components/profile/AvatarGroup';
import { LuEye, LuPaperclip } from 'react-icons/lu';
import { SquarePen, Trash } from 'lucide-react';
import moment from "moment";
import { UserContext } from '@/shared/context/useContext'
import { Users } from 'lucide-react';

const TaskCard = ({
  title,
  description,
  priority,
  status,
  progress,
  createdAt,
  dueDate,
  updatedAt,
  assignedTo,
  attachmentCount,
  completedTodoCount,
  todoChecklist,
  onClick,
  onView,
  onDelete
}) => {
  const getStatusTagColor = () => {
    switch (status) {
      case 'In Progress':
        return 'text-cyan-500 bg-cyan-50 border  border-cyan-500/10';
      case 'Completed':
        return 'text-lime-500 bg-lime-50 border border-lime-500/20';
      default:
        return 'text-violet-500 bg-violet-50 border border-violet-500/10';
    }
  };

  const getPriorityTagColor = () => {
    switch (priority) {
      case "Low":
        return 'bg-green-500  border border-green-500/10';
      case "Medium":
        return 'bg-amber-500 border border-amber-500/10';
      default:
        return 'bg-red-500 border border-red-500/10';
    }
  }
  
  const { user } = useContext(UserContext)
  return (
    <div className='bg-blue-50 rounded-xl py-4 shadow-md shadow-gray-100 border border-gray-200/50 w-auto '>
      <div className='flex justify-between px-4 '>
        <div className='flex gap-3'>
        <div className={`flex items-center  text-[11px] font-medium ${getStatusTagColor()} px-4 py-0.5 rounded`}>{status}</div>
        <div className={`flex items-center text-[11px] font-medium text-white  ${getPriorityTagColor()} px-4 py-0.5  rounded`}>{priority} Priority</div>
        </div>
        <div>
            {
            user?.role === "admin" && <button
              type='button'
               className="p-1 rounded bg-gray-100 text-red-400 hover:text-red-500 hover:bg-red-200"
              onClick={onDelete}>
              <Trash size={16}/>
            </button>
          }
        </div>
         
      </div>
      <div className={`px-4 border-l-[3px] bg-white ${status === "In Progress"
        ? "border-cyan-500" : status === "Completed"
          ? "border-indigo-500"
          : "border-violet-500"}`}>
        <p className='text-sm font-medium text-gray-800 mt-4 line-clamp-2'>
          {title}
        </p>
        <p className='text-xs text-gray-500 mt-1.5 line-clamp-2 leading-[18px]'>
          {description}
        </p>
        <p className='text-[13px] text-gray-700/80 font-medium mt-2 mb-2 leading-[18px]'>
          Task Done:{" "}
          <span className='font-semibold text-gray-700'>
            {completedTodoCount}/{todoChecklist.length || 0}
          </span>
        </p>
        <Progress progress={progress} status={status} />
      </div>

      <div className='px-4'>
        <div className='flex items-center justify-between gap-10 my-1'>
          <div>
            <label className='text-xs text-gray-500 '>
              Start Date
            </label>
            <p className='text-[13px] font-medium text-gray-900'>
              {moment(createdAt).format("Do MMM YYYY")}
            </p>
          </div>

          <div>
            <label className='text-xs text-gray-500'>
              Due Date
            </label>
            <p className='text-[13px] font-medium text-gray-900'>
              {moment(dueDate).format("Do MMM YYYY")}
            </p>
          </div>

          <div>
            <label className='text-xs text-gray-500'>
              Updated Date
            </label>
            <p className='text-[13px] font-medium text-gray-900'>
              {moment(updatedAt).format("Do MMM YYYY")}
            </p>
          </div>
        </div>
        <div className='flex items-center justify-between mt-3'>
         <div className='flex items-center text-sm gap-1 text-gray-400'>
          <Users size={15}/> {assignedTo}
         </div>
          {
            attachmentCount > 0 && (
              <div className='flex items-center gap-2 bg-blue-50 px-2.5 py-1.5 rounded-lg'>
                <LuPaperclip className='text-primary' />{" "}
                <span className='text-xs text-gray-900'>{attachmentCount}</span>
              </div>
            )}
        </div>
        <div className='flex items-center gap-2'>
          {
            user?.role === "admin" && <button
              type='button'
              className='w-full flex items-center justify-center gap-1.5 text-xs font-medium  text-primary border border-primary hover:bg-primary/10 rounded-lg py-2 mt-4 cursor-pointer'
              onClick={onView}>
              <LuEye className='text-sm' /> View Task
            </button>
          }
          <button
            type='button'
            className='w-full flex items-center justify-center gap-1.5 text-xs font-medium text-white bg-primary hover:bg-primary/50 rounded-lg py-2 mt-4 cursor-pointer'
            onClick={onClick}>
            <SquarePen size={15} /> Update Task
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskCard

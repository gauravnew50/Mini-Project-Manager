using TaskManagerApi.DTOs;
using TaskManagerApi.Models;

namespace TaskManagerApi.Services
{
    public interface ITaskService
    {
        Task<TaskItem?> GetTaskByIdAsync(int id, int userId);
        Task<TaskItem> CreateTaskAsync(TaskCreateDto taskDto, int projectId, int userId);
        Task<TaskItem?> UpdateTaskAsync(int id, TaskUpdateDto taskDto, int userId);
        Task<bool> DeleteTaskAsync(int id, int userId);
    }
}
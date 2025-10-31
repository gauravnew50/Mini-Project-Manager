using TaskManagerApi.DTOs;
using TaskManagerApi.Models;

namespace TaskManagerApi.Services
{
    public interface IProjectService
    {
        Task<IEnumerable<Project>> GetUserProjectsAsync(int userId);
        Task<Project?> GetProjectByIdAsync(int id, int userId);
        Task<Project> CreateProjectAsync(ProjectCreateDto projectDto, int userId);
        Task<bool> DeleteProjectAsync(int id, int userId);
    }
}
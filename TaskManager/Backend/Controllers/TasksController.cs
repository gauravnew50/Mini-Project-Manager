using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TaskManagerApi.DTOs;
using TaskManagerApi.Services;

namespace TaskManagerApi.Controllers
{
    [Route("api")]
    [ApiController]
    [Authorize]
    public class TasksController : ControllerBase
    {
        private readonly ITaskService _taskService;

        public TasksController(ITaskService taskService)
        {
            _taskService = taskService;
        }

        [HttpPost("projects/{projectId}/tasks")]
        public async Task<ActionResult> CreateTask(int projectId, TaskCreateDto taskDto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            
            try
            {
                var task = await _taskService.CreateTaskAsync(taskDto, projectId, userId);
                return CreatedAtAction(nameof(GetTask), new { taskId = task.Id }, task);
            }
            catch (UnauthorizedAccessException)
            {
                return NotFound();
            }
        }

        [HttpGet("tasks/{taskId}")]
        public async Task<ActionResult> GetTask(int taskId)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var task = await _taskService.GetTaskByIdAsync(taskId, userId);

            if (task == null)
                return NotFound();

            return Ok(task);
        }

        [HttpPut("tasks/{taskId}")]
        public async Task<ActionResult> UpdateTask(int taskId, TaskUpdateDto taskDto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var task = await _taskService.UpdateTaskAsync(taskId, taskDto, userId);

            if (task == null)
                return NotFound();

            return Ok(task);
        }

        [HttpDelete("tasks/{taskId}")]
        public async Task<ActionResult> DeleteTask(int taskId)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var result = await _taskService.DeleteTaskAsync(taskId, userId);

            if (!result)
                return NotFound();

            return NoContent();
        }
    }
}
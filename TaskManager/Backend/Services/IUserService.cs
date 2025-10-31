using TaskManagerApi.Models;
using TaskManagerApi.DTOs;

namespace TaskManagerApi.Services
{
    public interface IUserService
    {
        Task<User?> GetUserByIdAsync(int id);
        Task<User?> GetUserByUsernameAsync(string username);
        Task<bool> RegisterUserAsync(UserRegisterDto userDto);
        Task<string?> LoginUserAsync(UserLoginDto userDto);
    }
}
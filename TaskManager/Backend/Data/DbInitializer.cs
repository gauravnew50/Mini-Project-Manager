using TaskManagerApi.Models;
using TaskManagerApi.Services;

namespace TaskManagerApi.Data
{
    public static class DbInitializer
    {
        public static void Initialize(ApplicationDbContext context)
        {
            context.Database.EnsureCreated();

            // Check if the database already has data
            if (context.Users.Any())
            {
                return; // Database has been seeded
            }

            // Create a password hash and salt
            UserService.CreatePasswordHash("password123", out byte[] passwordHash, out byte[] passwordSalt);

            // Add a demo user
            var demoUser = new User
            {
                Username = "demouser",
                Email = "demo@example.com",
                PasswordHash = passwordHash,
                PasswordSalt = passwordSalt
            };

            context.Users.Add(demoUser);
            context.SaveChanges();

            // Add demo projects
            var projects = new Project[]
            {
                new Project
                {
                    Name = "Website Redesign",
                    Description = "Redesign the company website",
                    UserId = demoUser.Id
                },
                new Project
                {
                    Name = "Mobile App Development",
                    Description = "Develop a new mobile app",
                    UserId = demoUser.Id
                }
            };

            context.Projects.AddRange(projects);
            context.SaveChanges();

            // Add demo tasks
            var tasks = new TaskItem[]
            {
                new TaskItem
                {
                    Title = "Design Homepage",
                    Description = "Create a new design for the homepage",
                    ProjectId = projects[0].Id
                },
                new TaskItem
                {
                    Title = "Implement Login",
                    Description = "Implement user authentication",
                    ProjectId = projects[0].Id
                },
                new TaskItem
                {
                    Title = "Create Wireframes",
                    Description = "Design wireframes for the mobile app",
                    ProjectId = projects[1].Id
                }
            };

            context.Tasks.AddRange(tasks);
            context.SaveChanges();
        }
    }
}
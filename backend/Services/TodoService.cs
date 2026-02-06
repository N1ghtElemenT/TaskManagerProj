using Microsoft.EntityFrameworkCore;
using TaskManagerAPI.Models;
using TaskManagerAPI.Data;

namespace TaskManagerAPI.Services;

public interface ITodoService
{
    Task<List<TodoItem>> GetAllTodosAsync(int userId);
    Task<TodoItem?> GetTodoByIdAsync(int id, int userId);
    Task<TodoItem> CreateTodoAsync(TodoItem todo, int userId);
    Task<TodoItem?> UpdateTodoAsync(int id, TodoItem todo, int userId);
    Task<bool> DeleteTodoAsync(int id, int userId);
    Task<List<TodoItem>> GetTodosByCategoryAsync(string category, int userId);
}

public class TodoService : ITodoService
{
    private readonly TaskManagerContext _context;

    public TodoService(TaskManagerContext context)
    {
        _context = context;
    }

    public async Task<List<TodoItem>> GetAllTodosAsync(int userId)
    {
        return await _context.TodoItems
            .Where(t => t.UserId == userId)
            .OrderByDescending(t => t.Priority)
            .ThenBy(t => t.DueDate)
            .ToListAsync();
    }

    public async Task<TodoItem?> GetTodoByIdAsync(int id, int userId)
    {
        return await _context.TodoItems
            .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
    }

    public async Task<TodoItem> CreateTodoAsync(TodoItem todo, int userId)
    {
        todo.UserId = userId;
        todo.CreatedAt = DateTime.UtcNow;
        
        _context.TodoItems.Add(todo);
        await _context.SaveChangesAsync();
        
        return todo;
    }

    public async Task<TodoItem?> UpdateTodoAsync(int id, TodoItem updatedTodo, int userId)
    {
        var existingTodo = await _context.TodoItems
            .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);

        if (existingTodo == null)
            return null;

        existingTodo.Title = updatedTodo.Title;
        existingTodo.Description = updatedTodo.Description;
        existingTodo.IsCompleted = updatedTodo.IsCompleted;
        existingTodo.Priority = updatedTodo.Priority;
        existingTodo.DueDate = updatedTodo.DueDate;
        existingTodo.Category = updatedTodo.Category;
        existingTodo.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        
        return existingTodo;
    }

    public async Task<bool> DeleteTodoAsync(int id, int userId)
    {
        var todo = await _context.TodoItems
            .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);

        if (todo == null)
            return false;

        _context.TodoItems.Remove(todo);
        await _context.SaveChangesAsync();
        
        return true;
    }

    public async Task<List<TodoItem>> GetTodosByCategoryAsync(string category, int userId)
    {
        return await _context.TodoItems
            .Where(t => t.UserId == userId && t.Category == category)
            .OrderByDescending(t => t.Priority)
            .ThenBy(t => t.DueDate)
            .ToListAsync();
    }
}

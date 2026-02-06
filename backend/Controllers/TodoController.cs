using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Swashbuckle.AspNetCore.Annotations;
using TaskManagerAPI.Models;
using TaskManagerAPI.Services;

namespace TaskManagerAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TodoController : ControllerBase
{
    private readonly ITodoService _todoService;

    public TodoController(ITodoService todoService)
    {
        _todoService = todoService;
    }

    private int GetUserId()
    {
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
        return int.Parse(userIdClaim?.Value ?? "0");
    }

    /// <summary>
    /// Get all todos for the current user
    /// </summary>
    [HttpGet]
    [SwaggerOperation(Summary = "Get all todos")]
    [SwaggerResponse(200, "Todos retrieved successfully")]
    public async Task<ActionResult<List<TodoItem>>> GetAllTodos()
    {
        var userId = GetUserId();
        var todos = await _todoService.GetAllTodosAsync(userId);
        return Ok(todos);
    }

    /// <summary>
    /// Get a specific todo by ID
    /// </summary>
    [HttpGet("{id}")]
    [SwaggerOperation(Summary = "Get todo by ID")]
    [SwaggerResponse(200, "Todo retrieved successfully")]
    [SwaggerResponse(404, "Todo not found")]
    public async Task<ActionResult<TodoItem>> GetTodoById(int id)
    {
        var userId = GetUserId();
        var todo = await _todoService.GetTodoByIdAsync(id, userId);
        
        if (todo == null)
            return NotFound(new { message = "Todo not found" });

        return Ok(todo);
    }

    /// <summary>
    /// Get todos by category
    /// </summary>
    [HttpGet("category/{category}")]
    [SwaggerOperation(Summary = "Get todos by category")]
    [SwaggerResponse(200, "Todos retrieved successfully")]
    public async Task<ActionResult<List<TodoItem>>> GetTodosByCategory(string category)
    {
        var userId = GetUserId();
        var todos = await _todoService.GetTodosByCategoryAsync(category, userId);
        return Ok(todos);
    }

    /// <summary>
    /// Create a new todo
    /// </summary>
    [HttpPost]
    [SwaggerOperation(Summary = "Create a new todo")]
    [SwaggerResponse(201, "Todo created successfully")]
    [SwaggerResponse(400, "Invalid request")]
    public async Task<ActionResult<TodoItem>> CreateTodo([FromBody] TodoItem todo)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var userId = GetUserId();
        var createdTodo = await _todoService.CreateTodoAsync(todo, userId);
        
        return CreatedAtAction(nameof(GetTodoById), new { id = createdTodo.Id }, createdTodo);
    }

    /// <summary>
    /// Update an existing todo
    /// </summary>
    [HttpPut("{id}")]
    [SwaggerOperation(Summary = "Update a todo")]
    [SwaggerResponse(200, "Todo updated successfully")]
    [SwaggerResponse(404, "Todo not found")]
    public async Task<ActionResult<TodoItem>> UpdateTodo(int id, [FromBody] TodoItem todo)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var userId = GetUserId();
        var updatedTodo = await _todoService.UpdateTodoAsync(id, todo, userId);
        
        if (updatedTodo == null)
            return NotFound(new { message = "Todo not found" });

        return Ok(updatedTodo);
    }

    /// <summary>
    /// Delete a todo
    /// </summary>
    [HttpDelete("{id}")]
    [SwaggerOperation(Summary = "Delete a todo")]
    [SwaggerResponse(200, "Todo deleted successfully")]
    [SwaggerResponse(404, "Todo not found")]
    public async Task<IActionResult> DeleteTodo(int id)
    {
        var userId = GetUserId();
        var result = await _todoService.DeleteTodoAsync(id, userId);
        
        if (!result)
            return NotFound(new { message = "Todo not found" });

        return Ok(new { message = "Todo deleted successfully" });
    }
}

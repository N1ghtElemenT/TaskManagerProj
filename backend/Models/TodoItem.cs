namespace TaskManagerAPI.Models;

public class TodoItem
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public bool IsCompleted { get; set; } = false;
    public int Priority { get; set; } = 1; // 1: Low, 2: Medium, 3: High
    public DateTime DueDate { get; set; } = DateTime.UtcNow.AddDays(7);
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }
    public string? Category { get; set; }
    
    // Foreign key
    public int UserId { get; set; }
    
    // Navigation property
    public User? User { get; set; }
}

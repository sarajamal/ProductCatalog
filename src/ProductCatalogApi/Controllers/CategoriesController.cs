using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductCatalogApi.Data;
using ProductCatalogApi.Models;

namespace ProductCatalogApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _context;

    public CategoriesController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/categories
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Category>>> GetCategories()
    {
        return await _context.Categories.ToListAsync();
    }

    // GET: api/categories/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Category>> GetCategory(int id)
    {
        var category = await _context.Categories.FindAsync(id);
        if (category == null)
        {
            return NotFound();
        }

        return category;
    }

    // POST: api/categories
    [HttpPost]
    public async Task<ActionResult<Category>> CreateCategory(CreateCategoryRequest request)
    {
        var name = request.CategoryName?.Trim() ?? string.Empty;

        if (name.Length == 0)
        {
            ModelState.AddModelError(nameof(Category.CategoryName), "Category name is required.");
        }
        else if (name.Length < CategoryNameMinLength || name.Length > CategoryNameMaxLength)
        {
            ModelState.AddModelError(nameof(Category.CategoryName),
                $"Category name must be between {CategoryNameMinLength} and {CategoryNameMaxLength} characters.");
        }
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        // Names are unique regardless of letter case ("books" = "Books")
        var lowerName = name.ToLower();
        var exists = await _context.Categories.AnyAsync(c => c.CategoryName.ToLower() == lowerName);
        if (exists)
        {
            return Problem(
                statusCode: StatusCodes.Status409Conflict,
                title: "Category already exists.",
                detail: $"A category named '{name}' already exists.");
        }

        var category = new Category { CategoryName = name };
        _context.Categories.Add(category);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetCategory), new { id = category.CategoryId }, category);
    }

    private const int CategoryNameMinLength = 2;
    private const int CategoryNameMaxLength = 50;
}

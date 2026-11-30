namespace ProductCatalogApi.Models;

// Body of POST /api/categories. The id is not sent: the database generates it.
public class CreateCategoryRequest
{
    public string? CategoryName { get; set; }
}

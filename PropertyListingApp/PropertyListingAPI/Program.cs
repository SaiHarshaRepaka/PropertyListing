using PropertyListingAPI.Models;
using PropertyListingAPI.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddCors();
builder.Services.AddSingleton<PropertyService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors(policy =>
    policy.WithOrigins("http://localhost:3000")
          .AllowAnyHeader()
          .AllowAnyMethod());

// Property listing endpoints
app.MapGet("/listings", (PropertyService propertyService) =>
{
    return propertyService.GetAll();
})
.WithName("GetAllListings");

app.MapGet("/listings/{id}", (PropertyService propertyService, int id) =>
{
    var property = propertyService.GetById(id);
    return property is not null ? Results.Ok(property) : Results.NotFound();
})
.WithName("GetListingById");

app.MapPost("/listings", (PropertyService propertyService, Property property) =>
{
    var newProperty = propertyService.Add(property);
    return Results.Created($"/listings/{newProperty.Id}", newProperty);
})
.WithName("CreateListing");

app.MapGet("/listings/search/{keyword}", (PropertyService propertyService, string keyword) =>
{
    return propertyService.Search(keyword);
})
.WithName("SearchListings");

app.MapPost("/listings/{id}/summary", (PropertyService propertyService, int id) =>
{
    var property = propertyService.GetById(id);
    if (property is null)
        return Results.NotFound();
    
    // Generate a simple AI summary (in a real app, this would call an AI service)
    var summary = new string[]
    {
        $"Prime location in {property.Location} offers excellent value for ${property.Price:N0}",
        $"{property.Title} features include: {property.Description.Substring(0, Math.Min(50, property.Description.Length))}...",
        "Highly recommended for investors and homebuyers alike"
    };
    
    return Results.Ok(summary);
})
.WithName("GenerateListingSummary");

app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}

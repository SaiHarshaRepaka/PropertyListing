using Microsoft.AspNetCore.Mvc.Testing;
using PropertyListingAPI.Models;
using System.Net.Http.Json;

namespace PropertyListingAPI.Tests
{
    public class ApiEndpointTests : IClassFixture<WebApplicationFactory<Program>>
    {
        private readonly WebApplicationFactory<Program> _factory;
        private readonly HttpClient _client;

        public ApiEndpointTests(WebApplicationFactory<Program> factory)
        {
            _factory = factory;
            _client = _factory.CreateClient();
        }

        [Fact]
        public async void GetAllListings_ReturnsSuccessAndCorrectContentType()
        {
            // Act
            var response = await _client.GetAsync("/listings");

            // Assert
            response.EnsureSuccessStatusCode();
            Assert.Equal("application/json; charset=utf-8", response.Content.Headers.ContentType?.ToString());
        }

        [Fact]
        public async void GetListingById_ReturnsSuccess_WhenPropertyExists()
        {
            // Act
            var response = await _client.GetAsync("/listings/1");

            // Assert
            response.EnsureSuccessStatusCode();
            Assert.Equal("application/json; charset=utf-8", response.Content.Headers.ContentType?.ToString());
        }

        [Fact]
        public async void GetListingById_ReturnsNotFound_WhenPropertyDoesNotExist()
        {
            // Act
            var response = await _client.GetAsync("/listings/999");

            // Assert
            Assert.Equal(System.Net.HttpStatusCode.NotFound, response.StatusCode);
        }

        [Fact]
        public async void CreateListing_ReturnsCreated_WhenValidPropertyProvided()
        {
            // Arrange
            var newProperty = new Property
            {
                Title = "Test Property",
                Price = 100000,
                Location = "Test Location",
                Description = "Test Description"
            };

            // Act
            var response = await _client.PostAsJsonAsync("/listings", newProperty);

            // Assert
            response.EnsureSuccessStatusCode();
            Assert.Equal(System.Net.HttpStatusCode.Created, response.StatusCode);
        }

        [Fact]
        public async void SearchListings_ReturnsSuccess()
        {
            // Act
            var response = await _client.GetAsync("/listings/search/Downtown");

            // Assert
            response.EnsureSuccessStatusCode();
        }

        [Fact]
        public async void GenerateListingSummary_ReturnsSuccess_WhenPropertyExists()
        {
            // Act
            var response = await _client.PostAsync("/listings/1/summary", null);

            // Assert
            response.EnsureSuccessStatusCode();
            Assert.Equal("application/json; charset=utf-8", response.Content.Headers.ContentType?.ToString());
        }
    }
}
using PropertyListingAPI.Models;
using PropertyListingAPI.Services;
using Xunit;

namespace PropertyListingAPI.Tests
{
    public class PropertyServiceTests
    {
        [Fact]
        public void GetAll_ReturnsAllProperties()
        {
            // Arrange
            var service = new PropertyService();

            // Act
            var result = service.GetAll();

            // Assert
            Assert.Equal(3, result.Count);
        }

        [Fact]
        public void GetById_ReturnsCorrectProperty_WhenPropertyExists()
        {
            // Arrange
            var service = new PropertyService();

            // Act
            var result = service.GetById(1);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(1, result.Id);
            Assert.Equal("Beautiful Apartment in Downtown", result.Title);
        }

        [Fact]
        public void GetById_ReturnsNull_WhenPropertyDoesNotExist()
        {
            // Arrange
            var service = new PropertyService();

            // Act
            var result = service.GetById(999);

            // Assert
            Assert.Null(result);
        }

        [Fact]
        public void Add_AddsNewProperty()
        {
            // Arrange
            var service = new PropertyService();
            var newProperty = new Property
            {
                Title = "Test Property",
                Price = 100000,
                Location = "Test Location",
                Description = "Test Description"
            };

            // Act
            var result = service.Add(newProperty);

            // Assert
            Assert.Equal(4, result.Id); // Should be the next ID
            Assert.Equal("Test Property", result.Title);
            Assert.Equal(100000, result.Price);
        }

        [Fact]
        public void Search_ReturnsMatchingProperties()
        {
            // Arrange
            var service = new PropertyService();

            // Act
            var result = service.Search("Downtown");

            // Assert
            Assert.Single(result);
            Assert.Equal("Beautiful Apartment in Downtown", result[0].Title);
        }

        [Fact]
        public void Search_ReturnsAllProperties_WhenKeywordIsEmpty()
        {
            // Arrange
            var service = new PropertyService();

            // Act
            var result = service.Search("");

            // Assert
            Assert.Equal(3, result.Count);
        }
    }
}
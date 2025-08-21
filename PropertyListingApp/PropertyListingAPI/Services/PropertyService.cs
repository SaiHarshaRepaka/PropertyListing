using PropertyListingAPI.Models;

namespace PropertyListingAPI.Services
{
    public class PropertyService
    {
        private readonly List<Property> _properties;
        private int _nextId;

        public PropertyService()
        {
            _properties = new List<Property>
            {
                new Property
                {
                    Id = 1,
                    Title = "Beautiful Apartment in Downtown",
                    Price = 250000,
                    Location = "New York, NY",
                    Description = "A lovely apartment with great views of the city skyline."
                },
                new Property
                {
                    Id = 2,
                    Title = "Cozy House with Garden",
                    Price = 450000,
                    Location = "San Francisco, CA",
                    Description = "Charming house with a beautiful garden and modern amenities."
                },
                new Property
                {
                    Id = 3,
                    Title = "Luxury Villa by the Beach",
                    Price = 1200000,
                    Location = "Miami, FL",
                    Description = "Stunning villa with direct beach access and private pool."
                }
            };
            _nextId = 4;
        }

        public List<Property> GetAll() => _properties;

        public Property? GetById(int id) => _properties.FirstOrDefault(p => p.Id == id);

        public Property Add(Property property)
        {
            property.Id = _nextId++;
            _properties.Add(property);
            return property;
        }

        public List<Property> Search(string keyword)
        {
            if (string.IsNullOrWhiteSpace(keyword))
                return _properties;

            return _properties.Where(p => 
                p.Title.Contains(keyword, StringComparison.OrdinalIgnoreCase) ||
                p.Description.Contains(keyword, StringComparison.OrdinalIgnoreCase) ||
                p.Location.Contains(keyword, StringComparison.OrdinalIgnoreCase)
            ).ToList();
        }
    }
}
import Shipping from '../models/Shipping.js';

// Get all shipping methods
export const getShippingMethods = async (req, res) => {
  try {
    const methods = await Shipping.find({ isActive: true }).sort({ cost: 1 });
    res.json(methods);
  } catch (error) {
    console.error('Error fetching shipping methods:', error);
    res.status(500).json({ message: 'Error fetching shipping methods' });
  }
};

// Calculate shipping cost
export const calculateShipping = async (req, res) => {
  try {
    const { subtotal, weight, country, zipCode } = req.body;
    
    let methods = await Shipping.find({ isActive: true });
    
    // Filter methods based on country availability
    if (country) {
      methods = methods.filter(method => 
        method.availableCountries.some(ac => ac.country === country)
      );
    }
    
    // Calculate costs
    const results = methods.map(method => {
      let cost = method.cost;
      
      // Apply free shipping threshold
      if (subtotal >= method.freeThreshold) {
        cost = 0;
      }
      
      // Check for country-specific pricing
      if (country) {
        const countryInfo = method.availableCountries.find(ac => ac.country === country);
        if (countryInfo) {
          cost = countryInfo.cost;
          if (subtotal >= method.freeThreshold) {
            cost = 0;
          }
        }
      }
      
      return {
        method: method.method,
        name: method.name,
        cost: cost,
        estimatedDelivery: `${method.deliveryDaysMin}-${method.deliveryDaysMax} business days`,
        freeThreshold: method.freeThreshold
      };
    });
    
    res.json(results);
  } catch (error) {
    console.error('Error calculating shipping:', error);
    res.status(500).json({ message: 'Error calculating shipping' });
  }
};
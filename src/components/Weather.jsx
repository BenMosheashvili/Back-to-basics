import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, Wind, Thermometer, MapPin, RefreshCw } from 'lucide-react';

const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [locationName, setLocationName] = useState('טוען מיקום...');

  const fetchWeather = async (lat = 31.66, lon = 34.57, name = 'אשקלון, ישראל') => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m`
      );
      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      
      // Strict numeric parsing
      const current = data.current;
      const parsedWeather = {
        temperature: typeof current.temperature_2m === 'number' ? current.temperature_2m : parseFloat(current.temperature_2m),
        wind: typeof current.wind_speed_10m === 'number' ? current.wind_speed_10m : parseFloat(current.wind_speed_10m),
        apparent: typeof current.apparent_temperature === 'number' ? current.apparent_temperature : parseFloat(current.apparent_temperature),
        code: current.weather_code
      };

      setWeather(parsedWeather);
      setLocationName(name);
    } catch (error) {
      console.error('Error fetching weather:', error);
      setWeather(null); // Fallback state
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude, 'מיקום נוכחי');
        },
        () => fetchWeather() // Fallback
      );
    } else {
      fetchWeather();
    }
  }, []);

  const getWeatherIcon = (code) => {
    if (code === 0) return <Sun className="text-yellow-400" size={64} />;
    if (code <= 3) return <Cloud className="text-slate-400" size={64} />;
    if (code >= 51) return <CloudRain className="text-blue-400" size={64} />;
    return <Sun className="text-yellow-400" size={64} />;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 min-h-[500px]">
        <RefreshCw size={48} className="animate-spin text-accent-primary mb-4" />
        <p className="text-text-secondary">מעדכן נתונים...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-10 min-h-[500px]">
      <div className="glass-card p-10 text-center relative overflow-hidden group">
        <div className="absolute top-0 left-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <MapPin size={120} />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-6 bg-white/5 p-6 rounded-3xl">
            {getWeatherIcon(weather?.code)}
          </div>
          
          <h2 className="text-5xl font-black mb-2 text-gradient">
            {weather ? Math.round(weather.temperature) : '--'}°C
          </h2>
          <p className="text-xl font-medium text-text-primary mb-6">{locationName}</p>
          
          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-3">
              <Wind className="text-accent-primary" size={20} />
              <div className="text-right">
                <p className="text-xs text-text-secondary">מהירות רוח</p>
                <p className="font-bold">{weather ? Math.round(weather.wind) : '--'} קמ"ש</p>
              </div>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl flex items-center gap-3">
              <Thermometer className="text-accent-primary" size={20} />
              <div className="text-right">
                <p className="text-xs text-text-secondary">מרגיש כמו</p>
                <p className="font-bold">{weather ? Math.round(weather.apparent) : '--'}°C</p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => fetchWeather()}
            className="mt-8 flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-white transition-colors"
          >
            <RefreshCw size={14} />
            <span>עדכן עכשיו</span>
          </button>
        </div>
      </div>

      <div className="text-center mt-8 px-4">
        <h3 className="text-2xl font-bold mb-2 text-gradient">תחזית חיה</h3>
        <p className="text-text-secondary text-sm">
          {weather ? 'נתוני מזג אוויר בזמן אמת מבוססי מיקום.' : 'נפתחה שגיאה בטעינת הנתונים. נסה שוב מאוחר יותר.'}
        </p>
      </div>
    </div>
  );
};

export default Weather;
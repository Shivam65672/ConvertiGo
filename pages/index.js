import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';

export default function Home() {
  const [activeTab, setActiveTab] = useState('length');
  const tabRef = useRef(null);

  const tabs = [
    { id: 'length', name: 'Length' },
    { id: 'weight', name: 'Weight' },
    { id: 'temperature', name: 'Temperature' },
    { id: 'currency', name: 'Currency' },
    { id: 'area', name: 'Area' },
    { id: 'volume', name: 'Volume' },
    { id: 'speed', name: 'Speed' },
    { id: 'time', name: 'Time' }
  ];

  return (
    <>
      <Head>
        <title>ConvertiGo | Professional Conversion Tool</title>
        <meta name="description" content="Professional unit converter for all your conversion needs" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="UTF-8" />
        
        {/* Favicon for all devices */}
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%238b5cf6' rx='20'/%3E%3Ctext x='50' y='68' font-size='50' text-anchor='middle' fill='white' font-weight='bold'%3E↺%3C/text%3E%3C/svg%3E" />
        
        {/* Apple Touch Icon */}
        <link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%238b5cf6' rx='20'/%3E%3Ctext x='50' y='68' font-size='50' text-anchor='middle' fill='white' font-weight='bold'%3E↺%3C/text%3E%3C/svg%3E" />
        
        {/* Android Chrome */}
        <link rel="icon" type="image/png" sizes="192x192" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%238b5cf6' rx='20'/%3E%3Ctext x='50' y='68' font-size='50' text-anchor='middle' fill='white' font-weight='bold'%3E↺%3C/text%3E%3C/svg%3E" />
        
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#8b5cf6" />
        <meta name="msapplication-TileColor" content="#8b5cf6" />
      </Head>

      <div className="container">
        <div className="app-header">
          <h1>ConvertiGo</h1>
          <p>Precision conversion at your fingertips</p>
        </div>

        <div className="tab-navigation-wrapper">
          <div className="tab-navigation" ref={tabRef}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'length' && <LengthConverter />}
        {activeTab === 'weight' && <WeightConverter />}
        {activeTab === 'temperature' && <TemperatureConverter />}
        {activeTab === 'currency' && <CurrencyConverter />}
        {activeTab === 'area' && <AreaConverter />}
        {activeTab === 'volume' && <VolumeConverter />}
        {activeTab === 'speed' && <SpeedConverter />}
        {activeTab === 'time' && <TimeConverter />}
      </div>
    </>
  );
}

// Length Converter
function LengthConverter() {
  const units = {
    'Meters': 1,
    'Kilometers': 1000,
    'Centimeters': 0.01,
    'Millimeters': 0.001,
    'Miles': 1609.344,
    'Feet': 0.3048,
    'Inches': 0.0254,
    'Yards': 0.9144
  };

  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Meters');
  const [toUnit, setToUnit] = useState('Feet');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!value) return;
    const baseValue = parseFloat(value) * units[fromUnit];
    const converted = baseValue / units[toUnit];
    setResult(converted);
  };

  const quickConvert = (val) => {
    setValue(val.toString());
  };

  return (
    <div className="converter-card">
      <div className="converter-title">Length Conversion</div>
      <div className="converter-form">
        <div className="input-group">
          <label>Enter Value</label>
          <input
            type="number"
            className="input-field"
            placeholder="0"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && convert()}
          />
        </div>

        <div className="unit-row">
          <div className="input-group">
            <label>From</label>
            <select className="select-field" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
          <button className="swap-btn" onClick={() => { setFromUnit(toUnit); setToUnit(fromUnit); }}>
            ⇄
          </button>
          <div className="input-group">
            <label>To</label>
            <select className="select-field" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
        </div>

        <button className="convert-btn" onClick={convert}>Convert</button>

        {result !== null && (
          <div className="result-display">
            <div className="result-label">Converted Value</div>
            <div className="result-value">{result.toFixed(6)}</div>
            <div className="result-unit">{toUnit}</div>
          </div>
        )}

        <div className="quick-convert">
          <div className="quick-title">Quick Convert</div>
          <div className="quick-buttons">
            <button className="quick-btn" onClick={() => quickConvert(1)}>1</button>
            <button className="quick-btn" onClick={() => quickConvert(5)}>5</button>
            <button className="quick-btn" onClick={() => quickConvert(10)}>10</button>
            <button className="quick-btn" onClick={() => quickConvert(25)}>25</button>
            <button className="quick-btn" onClick={() => quickConvert(50)}>50</button>
            <button className="quick-btn" onClick={() => quickConvert(100)}>100</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Weight Converter
function WeightConverter() {
  const units = {
    'Grams': 1,
    'Kilograms': 1000,
    'Milligrams': 0.001,
    'Pounds': 453.59237,
    'Ounces': 28.349523125,
    'Tons': 907184.74
  };

  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Kilograms');
  const [toUnit, setToUnit] = useState('Pounds');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!value) return;
    const baseValue = parseFloat(value) * units[fromUnit];
    const converted = baseValue / units[toUnit];
    setResult(converted);
  };

  const quickConvert = (val) => {
    setValue(val.toString());
  };

  return (
    <div className="converter-card">
      <div className="converter-title">Weight Conversion</div>
      <div className="converter-form">
        <div className="input-group">
          <label>Enter Value</label>
          <input type="number" className="input-field" placeholder="0" value={value} onChange={(e) => setValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && convert()} />
        </div>
        <div className="unit-row">
          <div className="input-group">
            <label>From</label>
            <select className="select-field" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
          <button className="swap-btn" onClick={() => { setFromUnit(toUnit); setToUnit(fromUnit); }}>⇄</button>
          <div className="input-group">
            <label>To</label>
            <select className="select-field" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
        </div>
        <button className="convert-btn" onClick={convert}>Convert</button>
        {result !== null && (
          <div className="result-display">
            <div className="result-label">Converted Value</div>
            <div className="result-value">{result.toFixed(4)}</div>
            <div className="result-unit">{toUnit}</div>
          </div>
        )}
        <div className="quick-convert">
          <div className="quick-title">Quick Convert</div>
          <div className="quick-buttons">
            <button className="quick-btn" onClick={() => quickConvert(1)}>1</button>
            <button className="quick-btn" onClick={() => quickConvert(5)}>5</button>
            <button className="quick-btn" onClick={() => quickConvert(10)}>10</button>
            <button className="quick-btn" onClick={() => quickConvert(25)}>25</button>
            <button className="quick-btn" onClick={() => quickConvert(50)}>50</button>
            <button className="quick-btn" onClick={() => quickConvert(100)}>100</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Temperature Converter
function TemperatureConverter() {
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Celsius');
  const [toUnit, setToUnit] = useState('Fahrenheit');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!value) return;
    let celsius;
    const numValue = parseFloat(value);

    switch (fromUnit) {
      case 'Celsius': celsius = numValue; break;
      case 'Fahrenheit': celsius = (numValue - 32) * 5 / 9; break;
      case 'Kelvin': celsius = numValue - 273.15; break;
      default: celsius = numValue;
    }

    let converted;
    switch (toUnit) {
      case 'Celsius': converted = celsius; break;
      case 'Fahrenheit': converted = (celsius * 9 / 5) + 32; break;
      case 'Kelvin': converted = celsius + 273.15; break;
      default: converted = celsius;
    }

    setResult(converted);
  };

  const quickConvert = (val) => {
    setValue(val.toString());
  };

  return (
    <div className="converter-card">
      <div className="converter-title">Temperature Conversion</div>
      <div className="converter-form">
        <div className="input-group">
          <label>Enter Value</label>
          <input type="number" className="input-field" placeholder="0" value={value} onChange={(e) => setValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && convert()} />
        </div>
        <div className="unit-row">
          <div className="input-group">
            <label>From</label>
            <select className="select-field" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              <option>Celsius</option><option>Fahrenheit</option><option>Kelvin</option>
            </select>
          </div>
          <button className="swap-btn" onClick={() => { setFromUnit(toUnit); setToUnit(fromUnit); }}>⇄</button>
          <div className="input-group">
            <label>To</label>
            <select className="select-field" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              <option>Celsius</option><option>Fahrenheit</option><option>Kelvin</option>
            </select>
          </div>
        </div>
        <button className="convert-btn" onClick={convert}>Convert</button>
        {result !== null && (
          <div className="result-display">
            <div className="result-label">Converted Value</div>
            <div className="result-value">{result.toFixed(2)}</div>
            <div className="result-unit">{toUnit}</div>
          </div>
        )}
        <div className="quick-convert">
          <div className="quick-title">Quick Convert</div>
          <div className="quick-buttons">
            <button className="quick-btn" onClick={() => quickConvert(0)}>0°C</button>
            <button className="quick-btn" onClick={() => quickConvert(32)}>32°F</button>
            <button className="quick-btn" onClick={() => quickConvert(100)}>100°C</button>
            <button className="quick-btn" onClick={() => quickConvert(212)}>212°F</button>
            <button className="quick-btn" onClick={() => quickConvert(273.15)}>273.15K</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Currency Converter
function CurrencyConverter() {
  const [value, setValue] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [result, setResult] = useState(null);
  const [rates, setRates] = useState(null);
  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeField, setActiveField] = useState('from');

  useEffect(() => {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
      .then(res => res.json())
      .then(data => {
        setRates(data.rates);
        const allCurrencies = Object.keys(data.rates).sort();
        setCurrencies(allCurrencies);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setLoading(false);
      });
  }, []);

  const convert = () => {
    if (!value || !rates) return;
    const usdValue = parseFloat(value) / rates[fromCurrency];
    const converted = usdValue * rates[toCurrency];
    setResult(converted);
  };

  const quickConvert = (val) => {
    setValue(val.toString());
  };

  const handleCurrencySelect = (currency, field) => {
    if (field === 'from') {
      setFromCurrency(currency);
    } else {
      setToCurrency(currency);
    }
    setShowDropdown(false);
    setSearchTerm('');
  };

  const getFilteredCurrencies = () => {
    if (!searchTerm) return currencies;
    return currencies.filter(currency =>
      currency.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div className="converter-card">
      <div className="converter-title">Currency Conversion</div>
      <div className="converter-form">
        <div className="input-group">
          <label>Enter Amount</label>
          <input
            type="number"
            className="input-field"
            placeholder="0"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && convert()}
          />
        </div>

        <div className="unit-row">
          <div className="input-group">
            <label>From</label>
            <div style={{ position: 'relative' }}>
              <div
                className="select-field"
                onClick={() => {
                  setActiveField('from');
                  setShowDropdown(!showDropdown);
                  setSearchTerm('');
                }}
                style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <span>{fromCurrency}</span>
                <span>▼</span>
              </div>
              {showDropdown && activeField === 'from' && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  marginTop: '4px',
                  zIndex: 10,
                  maxHeight: '200px',
                  overflowY: 'auto',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                }}>
                  <input
                    type="text"
                    placeholder="Search currency..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px',
                      background: 'var(--bg-input)',
                      border: 'none',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      borderBottom: '1px solid var(--border)'
                    }}
                    autoFocus
                  />
                  <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                    {getFilteredCurrencies().map(currency => (
                      <div
                        key={currency}
                        onClick={() => handleCurrencySelect(currency, 'from')}
                        style={{
                          padding: '8px 12px',
                          cursor: 'pointer',
                          transition: 'background 0.2s',
                          fontSize: '0.9rem'
                        }}
                        onMouseEnter={(e) => e.target.style.background = 'rgba(139, 92, 246, 0.2)'}
                        onMouseLeave={(e) => e.target.style.background = 'transparent'}
                      >
                        {currency}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <button className="swap-btn" onClick={() => {
            setFromCurrency(toCurrency);
            setToCurrency(fromCurrency);
          }}>
            ⇄
          </button>

          <div className="input-group">
            <label>To</label>
            <div style={{ position: 'relative' }}>
              <div
                className="select-field"
                onClick={() => {
                  setActiveField('to');
                  setShowDropdown(!showDropdown);
                  setSearchTerm('');
                }}
                style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <span>{toCurrency}</span>
                <span>▼</span>
              </div>
              {showDropdown && activeField === 'to' && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  marginTop: '4px',
                  zIndex: 10,
                  maxHeight: '200px',
                  overflowY: 'auto',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                }}>
                  <input
                    type="text"
                    placeholder="Search currency..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px',
                      background: 'var(--bg-input)',
                      border: 'none',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      borderBottom: '1px solid var(--border)'
                    }}
                    autoFocus
                  />
                  <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                    {getFilteredCurrencies().map(currency => (
                      <div
                        key={currency}
                        onClick={() => handleCurrencySelect(currency, 'to')}
                        style={{
                          padding: '8px 12px',
                          cursor: 'pointer',
                          transition: 'background 0.2s',
                          fontSize: '0.9rem'
                        }}
                        onMouseEnter={(e) => e.target.style.background = 'rgba(139, 92, 246, 0.2)'}
                        onMouseLeave={(e) => e.target.style.background = 'transparent'}
                      >
                        {currency}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <button className="convert-btn" onClick={convert}>Convert</button>

        {loading && <div className="loading">Loading exchange rates...</div>}
        {result !== null && !loading && (
          <div className="result-display">
            <div className="result-label">Converted Amount</div>
            <div className="result-value">{result.toFixed(2)}</div>
            <div className="result-unit">{toCurrency}</div>
            <div className="currency-info">
              1 {fromCurrency} = {(1 / rates[fromCurrency] * rates[toCurrency]).toFixed(4)} {toCurrency}
              <br />
              Live exchange rates provided by ExchangeRate-API
            </div>
          </div>
        )}

        <div className="quick-convert">
          <div className="quick-title">Quick Amounts</div>
          <div className="quick-buttons">
            <button className="quick-btn" onClick={() => quickConvert(1)}>1</button>
            <button className="quick-btn" onClick={() => quickConvert(5)}>5</button>
            <button className="quick-btn" onClick={() => quickConvert(10)}>10</button>
            <button className="quick-btn" onClick={() => quickConvert(25)}>25</button>
            <button className="quick-btn" onClick={() => quickConvert(50)}>50</button>
            <button className="quick-btn" onClick={() => quickConvert(100)}>100</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Area Converter
function AreaConverter() {
  const units = {
    'Square Meters': 1,
    'Square Kilometers': 1000000,
    'Square Feet': 0.092903,
    'Square Yards': 0.836127,
    'Acres': 4046.86,
    'Hectares': 10000
  };

  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Square Meters');
  const [toUnit, setToUnit] = useState('Square Feet');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!value) return;
    const baseValue = parseFloat(value) * units[fromUnit];
    const converted = baseValue / units[toUnit];
    setResult(converted);
  };

  const quickConvert = (val) => {
    setValue(val.toString());
  };

  return (
    <div className="converter-card">
      <div className="converter-title">Area Conversion</div>
      <div className="converter-form">
        <div className="input-group">
          <label>Enter Value</label>
          <input type="number" className="input-field" placeholder="0" value={value} onChange={(e) => setValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && convert()} />
        </div>
        <div className="unit-row">
          <div className="input-group">
            <label>From</label>
            <select className="select-field" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
          <button className="swap-btn" onClick={() => { setFromUnit(toUnit); setToUnit(fromUnit); }}>⇄</button>
          <div className="input-group">
            <label>To</label>
            <select className="select-field" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
        </div>
        <button className="convert-btn" onClick={convert}>Convert</button>
        {result !== null && (
          <div className="result-display">
            <div className="result-label">Converted Value</div>
            <div className="result-value">{result.toFixed(4)}</div>
            <div className="result-unit">{toUnit}</div>
          </div>
        )}
        <div className="quick-convert">
          <div className="quick-title">Quick Convert</div>
          <div className="quick-buttons">
            <button className="quick-btn" onClick={() => quickConvert(1)}>1</button>
            <button className="quick-btn" onClick={() => quickConvert(10)}>10</button>
            <button className="quick-btn" onClick={() => quickConvert(100)}>100</button>
            <button className="quick-btn" onClick={() => quickConvert(1000)}>1000</button>
            <button className="quick-btn" onClick={() => quickConvert(10000)}>10000</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Volume Converter
function VolumeConverter() {
  const units = {
    'Liters': 1,
    'Milliliters': 0.001,
    'Gallons': 3.78541,
    'Quarts': 0.946353,
    'Cubic Meters': 1000,
    'Cubic Feet': 28.3168
  };

  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Liters');
  const [toUnit, setToUnit] = useState('Gallons');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!value) return;
    const baseValue = parseFloat(value) * units[fromUnit];
    const converted = baseValue / units[toUnit];
    setResult(converted);
  };

  const quickConvert = (val) => {
    setValue(val.toString());
  };

  return (
    <div className="converter-card">
      <div className="converter-title">Volume Conversion</div>
      <div className="converter-form">
        <div className="input-group">
          <label>Enter Value</label>
          <input type="number" className="input-field" placeholder="0" value={value} onChange={(e) => setValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && convert()} />
        </div>
        <div className="unit-row">
          <div className="input-group">
            <label>From</label>
            <select className="select-field" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
          <button className="swap-btn" onClick={() => { setFromUnit(toUnit); setToUnit(fromUnit); }}>⇄</button>
          <div className="input-group">
            <label>To</label>
            <select className="select-field" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
        </div>
        <button className="convert-btn" onClick={convert}>Convert</button>
        {result !== null && (
          <div className="result-display">
            <div className="result-label">Converted Value</div>
            <div className="result-value">{result.toFixed(4)}</div>
            <div className="result-unit">{toUnit}</div>
          </div>
        )}
        <div className="quick-convert">
          <div className="quick-title">Quick Convert</div>
          <div className="quick-buttons">
            <button className="quick-btn" onClick={() => quickConvert(1)}>1 L</button>
            <button className="quick-btn" onClick={() => quickConvert(5)}>5 L</button>
            <button className="quick-btn" onClick={() => quickConvert(10)}>10 L</button>
            <button className="quick-btn" onClick={() => quickConvert(20)}>20 L</button>
            <button className="quick-btn" onClick={() => quickConvert(50)}>50 L</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Speed Converter
function SpeedConverter() {
  const units = {
    'Meters per Second': 1,
    'Kilometers per Hour': 0.277778,
    'Miles per Hour': 0.44704,
    'Knots': 0.514444
  };

  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Kilometers per Hour');
  const [toUnit, setToUnit] = useState('Miles per Hour');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!value) return;
    const baseValue = parseFloat(value) * units[fromUnit];
    const converted = baseValue / units[toUnit];
    setResult(converted);
  };

  const quickConvert = (val) => {
    setValue(val.toString());
  };

  return (
    <div className="converter-card">
      <div className="converter-title">Speed Conversion</div>
      <div className="converter-form">
        <div className="input-group">
          <label>Enter Value</label>
          <input type="number" className="input-field" placeholder="0" value={value} onChange={(e) => setValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && convert()} />
        </div>
        <div className="unit-row">
          <div className="input-group">
            <label>From</label>
            <select className="select-field" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
          <button className="swap-btn" onClick={() => { setFromUnit(toUnit); setToUnit(fromUnit); }}>⇄</button>
          <div className="input-group">
            <label>To</label>
            <select className="select-field" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
        </div>
        <button className="convert-btn" onClick={convert}>Convert</button>
        {result !== null && (
          <div className="result-display">
            <div className="result-label">Converted Value</div>
            <div className="result-value">{result.toFixed(4)}</div>
            <div className="result-unit">{toUnit}</div>
          </div>
        )}
        <div className="quick-convert">
          <div className="quick-title">Quick Convert</div>
          <div className="quick-buttons">
            <button className="quick-btn" onClick={() => quickConvert(10)}>10 km/h</button>
            <button className="quick-btn" onClick={() => quickConvert(30)}>30 km/h</button>
            <button className="quick-btn" onClick={() => quickConvert(50)}>50 km/h</button>
            <button className="quick-btn" onClick={() => quickConvert(80)}>80 km/h</button>
            <button className="quick-btn" onClick={() => quickConvert(100)}>100 km/h</button>
            <button className="quick-btn" onClick={() => quickConvert(120)}>120 km/h</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Time Converter
function TimeConverter() {
  const units = {
    'Seconds': 1,
    'Minutes': 60,
    'Hours': 3600,
    'Days': 86400,
    'Weeks': 604800
  };

  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('Hours');
  const [toUnit, setToUnit] = useState('Minutes');
  const [result, setResult] = useState(null);

  const convert = () => {
    if (!value) return;
    const baseValue = parseFloat(value) * units[fromUnit];
    const converted = baseValue / units[toUnit];
    setResult(converted);
  };

  const quickConvert = (val) => {
    setValue(val.toString());
  };

  return (
    <div className="converter-card">
      <div className="converter-title">Time Conversion</div>
      <div className="converter-form">
        <div className="input-group">
          <label>Enter Value</label>
          <input type="number" className="input-field" placeholder="0" value={value} onChange={(e) => setValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && convert()} />
        </div>
        <div className="unit-row">
          <div className="input-group">
            <label>From</label>
            <select className="select-field" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
          <button className="swap-btn" onClick={() => { setFromUnit(toUnit); setToUnit(fromUnit); }}>⇄</button>
          <div className="input-group">
            <label>To</label>
            <select className="select-field" value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
              {Object.keys(units).map(unit => <option key={unit}>{unit}</option>)}
            </select>
          </div>
        </div>
        <button className="convert-btn" onClick={convert}>Convert</button>
        {result !== null && (
          <div className="result-display">
            <div className="result-label">Converted Value</div>
            <div className="result-value">{result.toFixed(6)}</div>
            <div className="result-unit">{toUnit}</div>
          </div>
        )}
        <div className="quick-convert">
          <div className="quick-title">Quick Convert</div>
          <div className="quick-buttons">
            <button className="quick-btn" onClick={() => quickConvert(1)}>1 hour</button>
            <button className="quick-btn" onClick={() => quickConvert(24)}>24 hours</button>
            <button className="quick-btn" onClick={() => quickConvert(60)}>60 mins</button>
            <button className="quick-btn" onClick={() => quickConvert(3600)}>3600 sec</button>
            <button className="quick-btn" onClick={() => quickConvert(7)}>7 days</button>
          </div>
        </div>
      </div>
    </div>
  );
}
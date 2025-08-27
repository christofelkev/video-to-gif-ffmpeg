import { useState } from 'react';

function App() {
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (e) => setVideo(e.target.files[0]);

  const handleConvert = async () => {
    if (!video) return;
    setLoading(true);

    const formData = new FormData();
    formData.append('video', video);

    const response = await fetch('http://localhost:5000/convert', {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = 'converted.gif';
      a.click();
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>🎥 Video to GIF Converter</h1>
      <input type="file" accept="video/*" onChange={handleFile} />
      <br />
      <br />
      <button onClick={handleConvert} disabled={!video || loading}>
        {loading ? 'Converting...' : 'Convert to GIF'}
      </button>
    </div>
  );
}

export default App;

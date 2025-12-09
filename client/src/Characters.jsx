import React, { useEffect, useState } from 'react';
import api from './api';

const JOBS = [
  'warrior','monk','whiteMage','blackMage','redMage','thief','paladin','darkKnight','beastmaster','bard','ranger','summoner','samurai','ninja','dragoon','blueMage','corsair','puppetmaster','dancer','scholar','geomancer','runeFencer'
];

const CRAFTS = ['woodworking','smithing','goldsmithing','clothcraft','leathercraft','bonecraft','alchemy','cooking'];

export default function Characters() {
  const [chars, setChars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/api/characters');
      setChars(res.data || []);
      setLoading(false);
    } catch (err) {
      setError('Failed to load characters');
      setLoading(false);
    }
  }

  function selectCharacter(id) {
    setSelectedId(id);
    const c = chars.find(x => x._id === id) || null;
    setCurrent(c ? { ...c } : null);
  }

  async function save() {
    if (!current || !current._id) return;
    try {
      await api.put(`/api/characters/${current._id}`, current);
      await load();
      setSelectedId(current._id);
    } catch (err) {
      setError('Failed to save character');
    }
  }

  async function createNew() {
    const base = { name: 'New Character' };
    try {
      const res = await api.post('/api/characters', base);
      await load();
      selectCharacter(res.data._id);
    } catch (err) {
      setError('Failed to create character');
    }
  }

  async function remove(id) {
    if (!confirm('Delete this character?')) return;
    try {
      await api.delete(`/api/characters/${id}`);
      await load();
      setCurrent(null);
      setSelectedId(null);
    } catch (err) {
      setError('Failed to delete');
    }
  }

  return (
    <div>
      <h2>Characters</h2>
      {loading && <div>Loading...</div>}
      {error && <div className="error">{error}</div>}

      <div className="layout">
        <aside className="sidebar">
          <button className="save-btn" onClick={createNew} style={{marginBottom:12}}>Create Character</button>
          {chars.map(c => (
            <div key={c._id} style={{marginBottom:6,display:'flex',gap:8,alignItems:'center'}}>
              <button className={"side-item" + (c._id === selectedId ? ' active' : '')} onClick={() => selectCharacter(c._id)}>{c.name}</button>
              <button onClick={() => remove(c._id)} style={{background:'transparent',border:0,color:'#c53030',cursor:'pointer'}}>×</button>
            </div>
          ))}
        </aside>

        <main className="main-area">
          {!current && <div>Select or create a character</div>}
          {current && (
            <div>
              <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:12}}>
                <input value={current.name} onChange={e => setCurrent(s => ({ ...s, name: e.target.value }))} />
                <button className="save-btn" onClick={save}>Save</button>
              </div>

              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
                <div>
                  <h3>Jobs</h3>
                  {JOBS.map(job => (
                    <div key={job} style={{display:'flex',gap:8,alignItems:'center',marginBottom:6}}>
                      <label style={{width:140,textTransform:'capitalize'}}>{job.replace(/([A-Z])/g, ' $1')}</label>
                      <input type="number" value={current[job] || 0} onChange={e => setCurrent(s => ({ ...s, [job]: Number(e.target.value) }))} style={{width:80}} />
                      <label style={{marginLeft:8}}><input type="checkbox" checked={!!current[`${job}IsMaster`]} onChange={e => setCurrent(s => ({ ...s, [`${job}IsMaster`]: e.target.checked }))} /> Master</label>
                    </div>
                  ))}
                </div>

                <div>
                  <h3>Crafting</h3>
                  {CRAFTS.map(c => (
                    <div key={c} style={{display:'flex',gap:8,alignItems:'center',marginBottom:6}}>
                      <label style={{width:160,textTransform:'capitalize'}}>{c}</label>
                      <input type="number" value={current[c] || 0} onChange={e => setCurrent(s => ({ ...s, [c]: Number(e.target.value) }))} style={{width:80}} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import api from './api';

const V_KEYS = ['vengeance0','vengeance15','vengeance20','vengeance25'];

export default function SittingInRabao() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTier, setActiveTier] = useState(null);
  const [editedMap, setEditedMap] = useState({}); // _id -> {vengeance...}

  useEffect(() => {
    setLoading(true);
    api.get('/api/odyssey')
      .then(res => { setEntries(res.data || []); setLoading(false); })
      .catch(() => { setError('Failed to load odyssey'); setLoading(false); });
  }, []);

  const tiers = useMemo(() => Array.from(new Set(entries.map(e => e.tier))), [entries]);

  useEffect(() => { if (tiers.length && !activeTier) setActiveTier(tiers[0]); }, [tiers, activeTier]);

  const filtered = entries.filter(e => e.tier === activeTier);

  const unsavedCount = filtered.reduce((acc, e) => {
    const edited = editedMap[e._id];
    if (!edited) return acc;
    // compare any key
    for (const k of V_KEYS) if (edited[k] !== !!e[k]) return acc + 1;
    return acc;
  }, 0);

  function toggleV(id, key, val) {
    setEditedMap(m => ({ ...m, [id]: { ...(m[id] || {}), [key]: val } }));
  }

  async function saveTier() {
    if (!filtered.length) return;
    const updates = filtered.map(e => {
      const edited = editedMap[e._id];
      const payload = { _id: e._id };
      V_KEYS.forEach(k => payload[k] = typeof (edited && edited[k]) !== 'undefined' ? !!edited[k] : !!e[k]);
      return payload;
    });

    try {
      await api.put('/api/odyssey/bulk', { updates });
      const res = await api.get('/api/odyssey');
      setEntries(res.data || []);
      // clear editedMap for saved ids
      setEditedMap(m => {
        const next = { ...m };
        filtered.forEach(e => { delete next[e._id]; });
        return next;
      });
    } catch (err) {
      setError('Failed to save odyssey changes');
    }
  }

  return (
    <div>
      <h2>Sitting in Rabao</h2>
      {loading && <div>Loading...</div>}
      {error && <div className="error">{error}</div>}

      <div className="layout">
        <aside className="sidebar">
          {['I','II','III','IV'].map(t => (
            <button key={t} className={"side-item" + (t === activeTier ? ' active' : '')} onClick={() => { setActiveTier(t); setEditedMap({}); }}>
              {`Atonement ${t}`}
            </button>
          ))}
        </aside>

        <main className="main-area">
          <div className="sub-tabs" style={{display:'flex',alignItems:'center',gap:12,marginBottom:8}}>
            <div style={{fontWeight:600}}>Tier: {activeTier}</div>
            <div style={{marginLeft:'auto'}}>Unsaved: {unsavedCount}</div>
          </div>

          <div className="save-row">
            <button className="save-btn" onClick={saveTier}>Save Changes ({unsavedCount})</button>
          </div>

          <div className="items">
            {filtered.map(e => {
              const edited = editedMap[e._id] || {};
              return (
                <div key={e._id} className="item">
                  <div className="item-title">{e.name}</div>
                  <div style={{fontSize:13,color:'#444',marginBottom:8}}>
                    <strong>Family:</strong> {e.monsterFamily || '—'} &nbsp; <strong>Equipment:</strong>
                    {Array.isArray(e.correspondingEquipment) && e.correspondingEquipment.length ? (
                      <span style={{marginLeft:8,display:'inline-flex',gap:6,flexWrap:'wrap'}}>
                        {e.correspondingEquipment.map((eq, idx) => (
                          <span key={idx} style={{background:'#eef6ff',padding:'2px 8px',borderRadius:12,fontSize:12}}>{eq}</span>
                        ))}
                      </span>
                    ) : (
                      <span style={{marginLeft:8}}>—</span>
                    )}
                  </div>
                  <div className="item-attrs" style={{display:'flex',gap:16,flexWrap:'wrap'}}>
                    {V_KEYS.map(k => (
                      <label key={k} style={{display:'flex',alignItems:'center',gap:6}}>
                        <input type="checkbox" checked={typeof edited[k] !== 'undefined' ? edited[k] : !!e[k]} onChange={ev => toggleV(e._id, k, ev.target.checked)} />
                        <span style={{fontSize:13}}>{k.replace('vengeance','V')}</span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

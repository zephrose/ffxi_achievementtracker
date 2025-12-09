import React, { useEffect, useMemo, useState } from 'react';
import api from './api';
import Tabs from './components/Tabs';
import ItemList from './components/ItemList';
import SittingInRabao from './SittingInRabao';
import Characters from './Characters';

export default function App() {
  const [page, setPage] = useState('achievements'); // or 'rabao' or 'characters'
  const [items, setItems] = useState([]);
  const [activeMain, setActiveMain] = useState(null);
  const [activeSub, setActiveSub] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editedMap, setEditedMap] = useState({}); // _id -> isComplete

  useEffect(() => {
    setLoading(true);
    api.get('/api/items')
      .then(res => {
        setItems(res.data || []);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load items');
        setLoading(false);
      });
  }, []);

  const mainCategories = useMemo(() => {
    return Array.from(new Set(items.map(i => i.mainCategory)));
  }, [items]);

  useEffect(() => {
    if (mainCategories.length && !activeMain) setActiveMain(mainCategories[0]);
  }, [mainCategories, activeMain]);

  const subCategories = useMemo(() => {
    if (!activeMain) return [];
    const subs = items.filter(i => i.mainCategory === activeMain).map(i => i.subCategory);
    return Array.from(new Set(subs));
  }, [items, activeMain]);

  useEffect(() => {
    if (subCategories.length && !activeSub) setActiveSub(subCategories[0]);
  }, [subCategories, activeSub]);

  const filtered = items.filter(i => i.mainCategory === activeMain && i.subCategory === activeSub);

  // compute whether there are unsaved changes in current filtered list
  const unsavedCount = filtered.reduce((acc, item) => {
    if (editedMap.hasOwnProperty(item._id) && editedMap[item._id] !== !!item.isComplete) return acc + 1;
    return acc;
  }, 0);

  return (
    <div className="container">
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:12}}>
        <h1 style={{margin:0}}>My Achievements</h1>
        <div style={{marginLeft:20}}>
          <button className={page==='achievements' ? 'tab active' : 'tab'} onClick={() => setPage('achievements')}>Achievements</button>
          <button className={page==='rabao' ? 'tab active' : 'tab'} onClick={() => setPage('rabao')}>Sitting in Rabao</button>
          <button className={page==='characters' ? 'tab active' : 'tab'} onClick={() => setPage('characters')}>Characters</button>
        </div>
      </div>
      {loading && <div>Loading...</div>}
      {error && <div className="error">{error}</div>}

      {page === 'achievements' && (
        <div className="layout">
        <aside className="sidebar">
          {mainCategories.map(mc => (
            <button
              key={mc}
              className={"side-item" + (mc === activeMain ? ' active' : '')}
              onClick={() => { setActiveMain(mc); setActiveSub(null); setEditedMap({}); }}
            >
              {mc}
            </button>
          ))}
        </aside>

        <main className="main-area">
          <Tabs
            categories={subCategories}
            active={activeSub}
            onChange={setActiveSub}
            className="sub-tabs"
          />

          <div className="save-row">
            <button
              className="save-btn"
              onClick={async () => {
                if (!filtered.length) return;
                const updates = filtered.map(i => ({ _id: i._id, isComplete: editedMap.hasOwnProperty(i._id) ? editedMap[i._id] : !!i.isComplete }));
                try {
                  await api.put('/api/items/bulk', { updates });
                  // refresh items from server
                  const res = await api.get('/api/items');
                  setItems(res.data || []);
                  setEditedMap({});
                } catch (err) {
                  setError('Failed to save changes');
                }
              }}
            >
              Save Changes ({unsavedCount})
            </button>
          </div>

          <ItemList items={filtered} editedMap={editedMap} onToggle={(id, val) => setEditedMap(m => ({ ...m, [id]: val }))} />
        </main>
        </div>
      )}

      {page === 'rabao' && (
        <SittingInRabao />
      )}

      {page === 'characters' && (
        <Characters />
      )}

      {!loading && !items.length && <div>No items available. Run the server seed script.</div>}
    </div>
  );
}

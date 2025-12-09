import React from 'react';

export default function ItemList({ items = [], editedMap = {}, onToggle = () => {} }) {
  return (
    <ul className="items">
      {items.map(item => {
        const checked = editedMap.hasOwnProperty(item._id) ? editedMap[item._id] : !!item.isComplete;
        return (
          <li key={item._id} className="item">
            <div className="item-title">
              <label>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={e => onToggle(item._id, e.target.checked)}
                />
                {' '}
                {item.title}
              </label>
            </div>
            <div className="item-attrs">
              <div><strong>Location:</strong> {item.location}</div>
              <div><strong>Quest:</strong> {item.quest}</div>
              <div><strong>Link:</strong> {item.link}</div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

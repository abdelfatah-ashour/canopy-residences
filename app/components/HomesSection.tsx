'use client';
import { useRef, useState, type KeyboardEvent } from 'react';
import { homeLayouts } from '../content';
import { FloorPlan } from './FloorPlan';

const PANEL_ID = 'home-layout-panel';
const tabId = (id: string) => `home-layout-tab-${id}`;

export function HomesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = homeLayouts[activeIndex];

  const selectTab = (index: number) => {
    const next = (index + homeLayouts.length) % homeLayouts.length;
    setActiveIndex(next);
    tabs.current[next]?.focus();
  };

  // Arrow keys move between tabs and select them (automatic activation)
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keyMap: Record<string, number> = {
      ArrowRight: activeIndex + 1,
      ArrowDown: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      ArrowUp: activeIndex - 1,
      Home: 0,
      End: homeLayouts.length - 1,
    };
    if (!(event.key in keyMap)) return;
    event.preventDefault();
    selectTab(keyMap[event.key]);
  };

  return (
    <section id='homes' className='homes section' aria-labelledby='homes-title'>
      <div className='homes__intro'>
        <h2 id='homes-title' className='section-title'>
          Four layouts, all with somewhere to sit outside.
        </h2>
        <p className='prose'>
          Plans are illustrative and not to scale. Sizes are the range across
          every home of that type in the building.
        </p>
      </div>
      <div className='homes__body'>
        <div
          className='layout-tabs'
          role='tablist'
          aria-label='Home layouts'
          aria-orientation='vertical'
        >
          {homeLayouts.map((layout, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={layout.id}
                ref={element => {
                  tabs.current[index] = element;
                }}
                id={tabId(layout.id)}
                type='button'
                role='tab'
                className='layout-tabs__tab'
                aria-selected={selected}
                aria-controls={PANEL_ID}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={onTabKeyDown}
              >
                <span className='layout-tabs__name'>{layout.name}</span>
                <span className='layout-tabs__size' aria-hidden='true'>
                  {layout.sizeRange}
                </span>
              </button>
            );
          })}
        </div>
        <div
          id={PANEL_ID}
          role='tabpanel'
          aria-labelledby={tabId(active.id)}
          tabIndex={0}
          className='layout-panel'
        >
          <FloorPlan key={active.id} layout={active} />
          <div className='layout-panel__detail'>
            <h3>{active.name}</h3>
            <p className='layout-panel__size'>{active.sizeRange}</p>
            <p>{active.summary}</p>
            <dl className='facts'>
              <div>
                <dt>Outdoor space</dt>
                <dd>{active.terrace}</dd>
              </div>
              <div>
                <dt>Homes of this type</dt>
                <dd>{active.count}</dd>
              </div>
            </dl>
            <a className='button button--secondary' href='#visit'>
              Ask about the {active.name.toLowerCase()}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

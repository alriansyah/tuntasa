import React, { useState } from 'react';

export default function LandingPage() {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  // A functional interactive demo to show what the app actually does,
  // instead of an un-interactive generic placeholder image.
  const [board, setBoard] = useState({
    todo: [
      { id: 'WEB-123', title: 'Design Login', assignee: 'Andi', priority: 'High', due: '20 Okt' },
    ],
    inProgress: [
      { id: 'WEB-124', title: 'Integrasi API', assignee: 'Budi', priority: 'High', due: '20 Okt' }
    ],
    done: [
      { id: 'WEB-125', title: 'Setup project', assignee: 'Citra', priority: 'Medium', due: '20 Okt' }
    ]
  });

  // Drag and drop placeholders to show interactivity
  const handleDragStart = (id: string) => {
    setDraggedItem(id);
  };

  const handleDrop = (e: React.DragEvent, targetColumn: keyof typeof board) => {
    e.preventDefault();
    if (!draggedItem) return;

    let sourceColumn: keyof typeof board | null = null;
    let itemToMove: { id: string; title: string; assignee: string; priority: string; due: string } | null = null;

    Object.entries(board).forEach(([col, items]) => {
      const found = items.find((item) => item.id === draggedItem);
      if (found) {
        sourceColumn = col as keyof typeof board;
        itemToMove = found;
      }
    });

    if (sourceColumn && itemToMove && sourceColumn !== targetColumn) {
      setBoard((prev) => ({
        ...prev,
        [sourceColumn as string]: prev[sourceColumn as keyof typeof board].filter((i) => i.id !== draggedItem),
        [targetColumn]: [...prev[targetColumn], itemToMove]
      }));
    }
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-border-subtle">
        <div className="w-full max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <a href="/" className="text-xl font-bold text-primary no-underline">ProjectHub</a>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#features" className="text-secondary font-medium hover:text-primary transition-colors">Workflow</a>
            <a href="#demo" className="text-secondary font-medium hover:text-primary transition-colors">Preview</a>
            <a 
              href="#" 
              className="inline-flex items-center justify-center px-6 py-2.5 rounded text-white bg-brand-teal hover:bg-brand-teal-hover font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
              onClick={(e) => { e.preventDefault(); alert('Sign up flow not implemented in prototype.'); }}
            >
              Start your workspace
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section className="bg-surface border-b border-border-subtle py-24 text-center">
          <div className="w-full max-w-3xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-primary leading-tight mb-6">
              Accountability for your team's workflow
            </h1>
            <p className="text-lg md:text-xl text-secondary mb-8 leading-relaxed">
              When work is scattered across chat and spreadsheets, teams lose track of who is doing what, what is late, and what is done. ProjectHub brings your team's responsibilities into one clear view.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <a 
                href="#" 
                className="inline-flex items-center justify-center px-6 py-3 rounded text-white bg-brand-teal hover:bg-brand-teal-hover font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
                onClick={(e) => { e.preventDefault(); alert('Sign up flow not implemented in prototype.'); }}
              >
                Create a workspace
              </a>
              <a 
                href="#demo" 
                className="inline-flex items-center justify-center px-6 py-3 rounded text-primary bg-transparent border border-border-subtle hover:bg-surface transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
              >
                View the board
              </a>
            </div>
          </div>
        </section>

        <section id="features" className="w-full max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-semibold text-center text-primary mb-12">How teams work in ProjectHub</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-10">
            <div className="border-t-2 border-border-subtle pt-6">
              <h3 className="text-xl font-semibold text-primary mb-3">Setup without friction</h3>
              <p className="text-secondary leading-relaxed">
                Create a workspace, set up projects, and invite team members. The process is straightforward, so your team can start logging work immediately without a steep learning curve.
              </p>
            </div>
            <div className="border-t-2 border-border-subtle pt-6">
              <h3 className="text-xl font-semibold text-primary mb-3">Track daily responsibilities</h3>
              <p className="text-secondary leading-relaxed">
                Assign tasks, set due dates, and update statuses on a shared board. Discussions stay attached to the relevant task, keeping decisions and context from getting lost in chat channels.
              </p>
            </div>
            <div className="border-t-2 border-border-subtle pt-6">
              <h3 className="text-xl font-semibold text-primary mb-3">Rely on clear progress</h3>
              <p className="text-secondary leading-relaxed">
                The operational dashboard calculates progress based on completed tasks. Status definitions are consistent across the workspace, so overdue reports reflect reality.
              </p>
            </div>
          </div>
        </section>

        <section id="demo" className="bg-surface border-y border-border-subtle py-20">
          <div className="w-full max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-semibold text-primary mb-4">Interactive preview</h2>
              <p className="text-secondary text-lg">Try dragging a task to update its status. This reflects the core task workflow.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pb-4 overflow-x-auto">
              {Object.entries(board).map(([colKey, tasks]) => {
                const title = colKey === 'todo' ? 'To Do' : colKey === 'inProgress' ? 'In Progress' : 'Done';
                return (
                  <div 
                    key={colKey}
                    className="bg-white border border-border-subtle rounded-md p-4 min-w-[280px]"
                    onDrop={(e) => handleDrop(e, colKey as keyof typeof board)}
                    onDragOver={handleDragOver}
                  >
                    <div className="flex justify-between items-center text-secondary text-sm font-semibold uppercase tracking-wider mb-4">
                      <span>{title}</span>
                      <span>{tasks.length}</span>
                    </div>
                    {tasks.map((task) => (
                      <div 
                        key={task.id} 
                        className="bg-white border border-border-subtle rounded p-4 mb-3 cursor-grab hover:border-secondary transition-colors"
                        draggable
                        onDragStart={() => handleDragStart(task.id)}
                      >
                        <div className="text-xs text-secondary mb-1">{task.id}</div>
                        <div className="text-sm font-medium text-primary mb-3">{task.title}</div>
                        <div className="flex justify-between items-center text-xs text-secondary">
                          <span>{task.assignee}</span>
                          <span className="px-1.5 py-0.5 rounded bg-surface border border-border-subtle">
                            {task.priority} · {task.due}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border-subtle">
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-xl font-bold text-primary">ProjectHub</div>
          <div className="flex gap-6">
            <a href="#" className="text-secondary hover:text-primary transition-colors font-medium" onClick={(e) => { e.preventDefault(); }}>Terms of Service</a>
            <a href="#" className="text-secondary hover:text-primary transition-colors font-medium" onClick={(e) => { e.preventDefault(); }}>Privacy Policy</a>
          </div>
        </div>
      </footer>
    </>
  );
}

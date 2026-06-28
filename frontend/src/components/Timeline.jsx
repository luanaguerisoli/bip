function formatDate(value) {
  if (!value) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default function Timeline({ updates }) {
  const sortedUpdates = [...(updates ?? [])].sort((left, right) => {
    const leftDate = new Date(left.createdAt ?? 0).getTime();
    const rightDate = new Date(right.createdAt ?? 0).getTime();
    return leftDate - rightDate;
  });

  if (sortedUpdates.length === 0) {
    return <p>No updates yet. Add the first project milestone.</p>;
  }

  return (
    <ol className="timeline" aria-label="Project updates timeline">
      {sortedUpdates.map((update, index) => (
        <li className="timeline-item" key={update.id ?? `${update.createdAt}-${index}`}>
          <span className="timeline-marker" aria-hidden="true" />
          <article className="timeline-card">
            <p className="timeline-date">Update {index + 1} · {formatDate(update.createdAt)}</p>
            <p>{update.content}</p>
            {update.imageUrl ? (
              <img
                className="timeline-image"
                src={update.imageUrl}
                alt="update"
              />
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
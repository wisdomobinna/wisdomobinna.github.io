export default function PubEntry({ id, tag, title, authors, authorSelf, venue, status, links = {}, aiArtLink }) {
  const renderAuthors = () => {
    if (!authorSelf || !authors.includes(authorSelf)) return authors;
    const idx = authors.indexOf(authorSelf);
    return (
      <>
        {authors.slice(0, idx)}
        <span className="me">{authorSelf}</span>
        {authors.slice(idx + authorSelf.length)}
      </>
    );
  };

  const hasLinks = links.paper || links.url || links.pdf || links.code || links.poster;

  return (
    <div className="pub-entry" id={id}>
      <div className="pub-venue">
        <span className="pub-tag">{tag}</span>
      </div>
      <div className="pub-details">
        <div className="pub-title">{title}</div>
        <div className="pub-authors">{renderAuthors()}</div>
        {venue && (
          <div className="pub-where">
            {venue}
            {status && <span className="pub-status">{status}</span>}
          </div>
        )}
        {(hasLinks || aiArtLink) && (
          <div className="pub-links">
            {links.paper && (
              <a href={links.paper} target="_blank" rel="noopener noreferrer">
                Paper
              </a>
            )}
            {links.url && (
              <a href={links.url} target="_blank" rel="noopener noreferrer">
                URL
              </a>
            )}
            {links.pdf && (
              <a href={links.pdf} target="_blank" rel="noopener noreferrer">
                PDF
              </a>
            )}
            {links.code && (
              <a href={links.code} target="_blank" rel="noopener noreferrer">
                Code
              </a>
            )}
            {links.poster && (
              <a href={links.poster} target="_blank" rel="noopener noreferrer">
                Poster
              </a>
            )}
            {aiArtLink && (
              <a href={aiArtLink} target="_blank" rel="noopener noreferrer">
                Georgetown AI Art Competition &amp; Exhibition
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

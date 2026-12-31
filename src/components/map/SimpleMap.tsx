export default function SimpleMap({ lieu }: { lieu: string }) {
  const place = encodeURIComponent(lieu.trim() || "Paris");
  const key: string | undefined = import.meta.env.VITE_GOOGLE_MAPS_KEY;

  return (
    <div className="mt-3">
      {key ? (
        <iframe
          title="SimpleDynamicMap"
          width="100%"
          height="450"
          style={{ border: "0" }}
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps/embed/v1/place?q=${place}&key=${encodeURIComponent(key)}`}
        ></iframe>
      ) : (
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${place}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Voir sur Google Maps
        </a>
      )}
    </div>
  );
}

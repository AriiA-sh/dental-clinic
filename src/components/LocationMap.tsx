export default function LocationMap() {
  const address = "12 Harley Street, London";
  const mapQuery = encodeURIComponent(address);

  return (
    <div className="overflow-hidden rounded-3xl border border-brand-border">
      <iframe
        title="Clinic location on the map"
        src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
        className="h-[280px] w-full sm:h-[360px] md:h-full md:min-h-[360px]"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export default function LocationMap() {
  const address = "تهران، خیابان نمونه، پلاک ۰۰";
  const mapQuery = encodeURIComponent(address);

  return (
    <div className="overflow-hidden rounded-3xl border border-brand-border">
      <iframe
        title="موقعیت کلینیک روی نقشه"
        src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
        width="100%"
        height="360"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
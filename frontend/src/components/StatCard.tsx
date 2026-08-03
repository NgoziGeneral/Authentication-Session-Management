interface StatCardProps {
  title: string;
  value: string | number;
  color?: string;
}

export default function StatCard({
  title,
  value,
  color = "#2563eb",
}: StatCardProps) {
  return (
    <div
      style={{
        background: "#1f2937",
        borderRadius: "12px",
        padding: "20px",
        minWidth: "220px",
        flex: 1,
        color: "white",
        boxShadow: "0 2px 8px rgba(0,0,0,.2)",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#9ca3af",
          fontSize: "14px",
        }}
      >
        {title}
      </p>

      <h2
        style={{
          marginTop: "12px",
          color,
          fontSize: "32px",
        }}
      >
        {value}
      </h2>
    </div>
  );
}
import { useTranslation } from "react-i18next";

interface BulletPoint {
  title: string;
  description: string;
}

interface BulletPointsProps {
  items: BulletPoint[];
}

export default function BulletPoints({ items }: BulletPointsProps) {
  const { t } = useTranslation();

  return (
    <ul className="divide-y divide-neutral-200">
      {items.map((item, index) => (
        <li key={index} className="flex gap-8 py-8">
          <span className="text-xl font-medium tracking-widest text-neutral-400">
            {String(index + 1).padStart(2, "0")}/
          </span>

          <div>
            <h3 className="text-lg font-medium text-neutral-900">
              {t(item.title)}
            </h3>

            <p className="mt-2 max-w-2xl text-xl leading-relaxed text-neutral-500">
              {t(item.description)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
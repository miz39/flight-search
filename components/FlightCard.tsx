import { FlightResult } from "@/lib/types";

interface FlightCardProps {
  flight: FlightResult;
  currency: string;
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${h}h ${m}m`;
}

function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("ja-JP", {
    month: "short",
    day: "numeric",
  });
}

export default function FlightCard({ flight, currency }: FlightCardProps) {
  const stops = flight.route.length - 1;
  const outboundRoutes = flight.route.filter(
    (_, i) =>
      i <=
      flight.route.findIndex(
        (r) => r.flyTo === flight.flyTo
      )
  );
  const returnRoutes = flight.route.filter(
    (_, i) =>
      i >
      flight.route.findIndex(
        (r) => r.flyTo === flight.flyTo
      )
  );

  const outboundStops = Math.max(0, outboundRoutes.length - 1);
  const returnStops = returnRoutes.length > 0 ? Math.max(0, returnRoutes.length - 1) : null;

  const priceFormatted = new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(flight.price);

  return (
    <a
      href={flight.deep_link}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition-all"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Flight info */}
        <div className="flex-1 space-y-2">
          {/* Outbound */}
          <div className="flex items-center gap-3">
            <div className="text-right min-w-[60px]">
              <div className="font-semibold text-gray-900">
                {formatTime(flight.local_departure)}
              </div>
              <div className="text-xs text-gray-500">
                {formatDate(flight.local_departure)}
              </div>
            </div>

            <div className="flex-1 flex items-center gap-2">
              <div className="h-px flex-1 bg-gray-300" />
              <div className="text-xs text-gray-500 whitespace-nowrap">
                {flight.fly_duration}
                {outboundStops > 0 && (
                  <span className="ml-1 text-orange-600">
                    ({outboundStops}回乗換)
                  </span>
                )}
              </div>
              <div className="h-px flex-1 bg-gray-300" />
            </div>

            <div className="min-w-[60px]">
              <div className="font-semibold text-gray-900">
                {formatTime(flight.local_arrival)}
              </div>
              <div className="text-xs text-gray-500">
                {formatDate(flight.local_arrival)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>
              {flight.cityFrom} ({flight.flyFrom}) → {flight.cityTo} (
              {flight.flyTo})
            </span>
          </div>

          {/* Return */}
          {returnRoutes.length > 0 && (
            <>
              <div className="flex items-center gap-3 mt-2">
                <div className="text-right min-w-[60px]">
                  <div className="font-semibold text-gray-900">
                    {formatTime(returnRoutes[0].local_departure)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatDate(returnRoutes[0].local_departure)}
                  </div>
                </div>

                <div className="flex-1 flex items-center gap-2">
                  <div className="h-px flex-1 bg-gray-300" />
                  <div className="text-xs text-gray-500 whitespace-nowrap">
                    {flight.return_duration}
                    {returnStops !== null && returnStops > 0 && (
                      <span className="ml-1 text-orange-600">
                        ({returnStops}回乗換)
                      </span>
                    )}
                  </div>
                  <div className="h-px flex-1 bg-gray-300" />
                </div>

                <div className="min-w-[60px]">
                  <div className="font-semibold text-gray-900">
                    {formatTime(
                      returnRoutes[returnRoutes.length - 1].local_arrival
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    {formatDate(
                      returnRoutes[returnRoutes.length - 1].local_arrival
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>
                  {flight.cityTo} ({flight.flyTo}) → {flight.cityFrom} (
                  {flight.flyFrom})
                </span>
              </div>
            </>
          )}

          {/* Airlines */}
          <div className="flex flex-wrap gap-1 mt-1">
            {flight.airlines.map((code) => (
              <span
                key={code}
                className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
              >
                {code}
              </span>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="text-right md:min-w-[120px]">
          <div className="text-2xl font-bold text-blue-600">
            {priceFormatted}
          </div>
          <div className="text-xs text-gray-500 mt-1">1名あたり</div>
        </div>
      </div>
    </a>
  );
}

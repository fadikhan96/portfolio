import { skeleton } from '../../utils';

/**
 * Renders a card with a short professional summary.
 * @param summary - The summary text.
 * @param loading - A boolean indicating if the data is still loading.
 * @returns JSX element representing the SummaryCard.
 */
const SummaryCard = ({
  summary,
  loading,
}: {
  summary: string;
  loading: boolean;
}) => {
  return (
    <div className="card shadow-lg compact bg-base-100">
      <div className="card-body">
        <div className="mx-3 flex items-center justify-between mb-2">
          <h5 className="card-title">
            {loading ? (
              skeleton({ widthCls: 'w-32', heightCls: 'h-8' })
            ) : (
              <span className="text-base-content opacity-70">About</span>
            )}
          </h5>
        </div>
        <div className="mx-3 text-base-content text-opacity-60">
          {loading ? (
            <div className="flex flex-col gap-2">
              {skeleton({ widthCls: 'w-full', heightCls: 'h-4' })}
              {skeleton({ widthCls: 'w-full', heightCls: 'h-4' })}
              {skeleton({ widthCls: 'w-9/12', heightCls: 'h-4' })}
            </div>
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-line">
              {summary}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;

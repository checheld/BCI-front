import * as React from 'react';

type UseInfiniteScrollProps = {
  isFetching: boolean;
  setCycle: React.Dispatch<React.SetStateAction<number>>;
  hasMore?: boolean;
};

/**
 * Custom hook to implement infinite scroll functionality.
 *
 * @param {Object} props - The properties for the hook.
 * @param {boolean} props.isFetching - Indicates if data is currently being fetched.
 * @param {React.Dispatch<React.SetStateAction<number>>} props.setCycle - Function to update the cycle or page count.
 * @param {boolean} [props.hasMore=true] - Indicates if there are more items to load.
 * @returns {Function} - Function to be used as a ref callback for the scroll target.
 */
const useInfiniteScroll = ({
  isFetching,
  setCycle,
  hasMore = true,
}: UseInfiniteScrollProps) => {
  // Reference to the IntersectionObserver instance
  const observer = React.useRef<IntersectionObserver | undefined>(undefined); // Cambia `undefined` a `undefined` para evitar readonly

  /**
   * Callback function to be used as a ref for the target element.
   * Sets up the IntersectionObserver to call `setCycle` when the target is intersecting and there are more items to load.
   *
   * @param {HTMLElement | undefined} node - The target DOM node to observe.
   */
  const getInfiniteScrollTarget = React.useCallback(
    (node: HTMLElement | undefined) => { // Cambié HTMLElement | undefined a HTMLElement | undefined
      // If currently fetching, do nothing
      if (isFetching) {
        return;
      }

      // Disconnect the previous observer if it exists
      if (observer.current) {
        observer.current.disconnect();
      }

      // Create a new IntersectionObserver
      observer.current = new IntersectionObserver(entries => {
        // If the target is intersecting and there are more items to load, increment the cycle
        if (entries[0].isIntersecting && hasMore) {
          setCycle(prevCycle => prevCycle + 1);
        }
      });

      // Observe the new node
      if (node) {
        observer.current.observe(node);
      }
    },
    [isFetching, setCycle, hasMore],
  );

  return getInfiniteScrollTarget;
};

/**
 * Hook to calculate values needed for implementing infinite scroll.
 *
 * @param {Object} params - The parameters for the hook.
 * @param {number} params.totalItems - Total number of items available.
 * @param {number} [params.limit=20] - Number of items to load per cycle.
 * @param {boolean} [params.initOffset=false] - Flag to determine if the offset should be reset.
 * @param {boolean} [params.hasErrorFetchingSteps=false] - Flag to indicate if there was an error fetching data.
 * @param {boolean} [params.shouldLoadMore=true] - Flag to indicate if more items should be loaded.
 * @returns {Object} - Returns offset, hasMore flag, and setCycle function.
 * @returns {number} offset - The calculated offset for the current cycle.
 * @returns {boolean} hasMore - Indicates if there are more items to load.
 * @returns {Function} setCycle - Function to update the cycle count.
 */
const useCalculateInfiniteScrollValues = ({
  totalItems,
  limit = 20,
  initOffset = false,
  hasErrorFetchingSteps = false,
  shouldLoadMore = true,
}: {
  totalItems: number;
  limit?: number;
  initOffset?: boolean;
  hasErrorFetchingSteps?: boolean;
  shouldLoadMore?: boolean;
}) => {
  const [cycle, setCycle] = React.useState(0);

  /**
   * Reset the cycle count to 0 if initOffset is true.
   */
  React.useEffect(() => {
    if (initOffset) {
      setCycle(0);
    }
  }, [initOffset]);

  /**
   * Calculate the offset based on the current cycle and limit.
   * If initOffset is true, the offset is set to 0.
   */
  const offset = React.useMemo(
    () => (initOffset ? 0 : limit * cycle),
    [limit, cycle, initOffset],
  );

  /**
   * Determine if there are more items to load.
   */
  const hasMore = React.useMemo(
    () => totalItems > offset,
    [offset, totalItems],
  );

  // Return early if there's an error fetching steps
  if (hasErrorFetchingSteps) {
    return { hasMore: false, setCycle, offset };
  }

  return {
    offset,
    hasMore: shouldLoadMore ? hasMore : shouldLoadMore,
    setCycle,
  };
};

const infiniteScrollHooks = {
  useInfiniteScroll,
  useCalculateInfiniteScrollValues,
};

export default infiniteScrollHooks;

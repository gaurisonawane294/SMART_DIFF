export interface ComparisonResult {
  similarity: number;
  differences: number;
  similarities: string[];
  differencePoints: string[];
}

export const parseComparison = (
  resultText: string,
  state?: any
): ComparisonResult => {

  if (state?.similarity !== undefined) {
    return {
      similarity: state.similarity,
      differences: state.differences,
      similarities: state.similarities || [],
      differencePoints: state.difference_points || []
    };
  }

  let current = "";

  const similarities: string[] = [];
  const differences: string[] = [];

  resultText.split("\n").forEach(line => {

    const text = line.trim();

    if (text.toLowerCase().includes("similarities")) {
      current = "similarities";
      return;
    }

    if (text.toLowerCase().includes("differences")) {
      current = "differences";
      return;
    }

    if (text.startsWith("-") || text.startsWith("*")) {

      if (current === "similarities")
        similarities.push(text.substring(1).trim());

      if (current === "differences")
        differences.push(text.substring(1).trim());

    }

  });

  const total = similarities.length + differences.length;

  return {

    similarity:
      total === 0
        ? 100
        : Math.round(similarities.length * 100 / total),

    differences: differences.length,

    similarities,

    differencePoints: differences

  };

};
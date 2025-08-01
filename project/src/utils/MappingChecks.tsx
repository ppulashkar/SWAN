import CheckSection from "./CheckSection";
import { statusColors, formatKeyToLabel } from "./config";

interface MappingChecksProps {
    outputData: Record<string, any>;
}

export default function MappingChecks({ outputData }: MappingChecksProps) {
    const finalDecision = outputData?.final_decision;
    const config = statusColors(finalDecision);

    return (
        <div>
            {Object.entries(outputData).map(([key, value]) => {
                if (typeof value !== "object" || !value) return null;

                const label = formatKeyToLabel(key);

                return (
                    <CheckSection
                        key={key}
                        check={value}
                        checkName={label}
                    />
                );
            })}

            {finalDecision && (
                <div className="mt-4 flex items-center gap-4">
                    <h4 className="font-medium text-gray-900">Final Decision:</h4>
                    <p className={`text-lg p-2 rounded-lg ${config?.textDeepColor} ${config?.bgLightColor}`}>
                        {finalDecision || 'No final decision available'}
                    </p>
                </div>
            )}
        </div>
    );
}

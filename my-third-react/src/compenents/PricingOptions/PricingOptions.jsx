import { use } from "react";
import PricingCard from "./PricingCard";

const PricingOptions = ({pricings}) => {
    const pricingsData = use(pricings);

    return (
        <div className="w-8/9 mx-auto">
            <h2 className="text-3xl mb-6">Get Offer Opportunity</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
                {pricingsData.map((pricing, index) => <PricingCard key={index} pricing={pricing}></PricingCard>)}
            </div>
        </div>
    );
};

export default PricingOptions;
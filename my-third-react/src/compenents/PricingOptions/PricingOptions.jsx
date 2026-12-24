import { use } from "react";
import PricingCard from "./PricingCard";

const PricingOptions = ({pricings}) => {
    const pricingsData = use(pricings);

    return (
        <div className="mx-4 md:mx-20 mt-10">
            <h2 className="text-5xl font-bold mb-6">Get Offer Opportunity</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
                {pricingsData.map((pricing, index) => <PricingCard key={index} pricing={pricing}></PricingCard>)}
            </div>
        </div>
    );
};

export default PricingOptions;
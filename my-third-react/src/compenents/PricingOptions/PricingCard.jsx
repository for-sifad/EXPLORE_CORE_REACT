import { Check } from "lucide-react";

const PricingCard = ({ pricing }) => {
    const { name, price, description, popular, features } = pricing;

    return (
        <div className="bg-slate-100 text-black p-8 h-fit">
            {
                popular && <span className="badge badge-xs badge-warning">Most Popular</span>
            }
            <h2 className="text-3xl font-bold mb-1">{name}</h2>
            <h4 className="text-sm font-bold underline">{price}</h4>
            <p className="text-xl leading-5 mt-3 mb-2">{description}</p>
            <ol>
                <h2 className="text-xl mb-0.5">Features</h2>
                {
                    features.map((feature, index) => <li key={index} className="leading-4.5 flex gap-1 text-[12px]"><Check />{feature}</li>)
                }
            </ol>
            <button className="btn btn-warning mt-3">Subscribe</button>
        </div>
    );
};

export default PricingCard;
import { Check} from "lucide-react";

const PricingCard = ({ pricing }) => {
    console.log(pricing)
    const { name, price, description, features } = pricing;

    return (
        <div className="bg-slate-100 text-black p-8 h-fit">
            <h2 className="text-3xl">{name}</h2>
            <h4 className="text-xl font-bold underline">{price}</h4>
            <p className="text-xl leading-4.5 mt-1.5 mb-2">{description}</p>
            <ol>
                <h2 className="text-xl">Features</h2>
                {
                    features.map(feature => <li className="leading-4.5 mb-1 flex gap-1"><Check />{feature}</li>)
                }
            </ol>
        </div>
    );
};

export default PricingCard;
import { BenefitCardType } from "./benefit_card.type";

const BenefitCard = ({ icon: Icon, title, description, className=""}: BenefitCardType) => (
    <div
        className={`p-4 rounded-xl bg-[#6975864D] ${className}`}
    >
        <Icon />
        <h4 className="text-24px700 text-white">{title}</h4>
        <p className="text-16px500 text-white pt-2">{description}</p>
    </div>
);


export default BenefitCard
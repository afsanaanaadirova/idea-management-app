import BenefitCard from "@/ui/components/BenefitCard";
import { CareerAdvantageIcon, GoalPath, SystemicInnovation, ValueGrowthIcon } from "@/data/assets/vectors";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import Button from "@/ui/shared/Button";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { useDispatch } from "react-redux";
import { toggleSidebarView } from "@/app/store/mobileScreenChange";
import { useAppSelector } from "@/app/hooks/useRedux";

const LoginSidebar = () => {
    const dispatch = useDispatch();
    const showSidebar = useAppSelector((state) => state.mobileScreenChange.showSidebar);
    return (
        <div className={`${showSidebar ? "block" : "hidden"} lg:block basis-[45%] max-w-[660px] rounded-3xl lg:rounded-none lg:rounded-l-[40px] md:max-w-full bg-bgBlack text-white py-4 pt-0 sm:px-12 pb-0 md:pb-32 `}>
            <div className="flex flex-col gap-24 sm:h-[1024px] h-full">
                <div className="pt-20 text-center md:text-left">
                    <h1 className="text-24px700 text-white sm:text-48px700">
                        İDEA Banka xoş gəlmisiniz!
                    </h1>
                    <p className="text-14px400 pt-4 text-white sm:text-20px400 mb-8">
                        İdeaBank – vətəndaşların ideya və təkliflərini toplayan,
                        dəyərləndirən və idarə edən mərkəzləşdirilmiş rəqəmsal platformadır.
                    </p>
                </div>

                <Swiper
                    direction="vertical"
                    slidesPerView="auto"
                    spaceBetween={10}
                    modules={[Autoplay]}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                    }}
                    speed={3000}
                    loop
                    allowTouchMove={false}
                    className="
    relative h-[400px]
    [&_.swiper-wrapper]:ease-linear!
    before:absolute before:top-0 before:left-0 before:right-0 before:h-20 before:z-10 before:bg-linear-to-b before:from-[#181B1A] before:to-transparent
    after:absolute after:bottom-0 after:left-0 after:right-0 after:h-20 after:z-10 after:bg-linear-to-t after:from-[#181B1A] after:to-transparent
  "
                    breakpoints={{
                        320: { slidesPerView: 2,speed:4000, spaceBetween:40},
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 2, spaceBetween:10}
                    }}>
                    <SwiperSlide>
                        <BenefitCard
                            icon={ValueGrowthIcon}
                            title="İnsan kapitalının dəyər artımı"
                            description="İşçilərin yaradıcılığı və təşəbbüskarlığı artır, bu da şirkətin innovasiya gücünü və bazarda çevik imicini möhkəmləndirir."
                        />
                    </SwiperSlide>
                    <SwiperSlide>
                        <BenefitCard
                            icon={CareerAdvantageIcon}
                            title="Karyera üstünlüyü"
                            description="İdea Bank sayəsində hər kəsin fikri dəyər qazanır, ideyalar reallaşır və innovasiyalar bir addım daha yaxınlaşır."
                        />
                    </SwiperSlide>
                    <SwiperSlide>
                        <BenefitCard
                            icon={GoalPath}
                            title="Hədəfə aparan yol"
                            description="İstifadəçi yalnız ideya göndərmir öz fikri ilə real dəyişiklik yaradır, şirkətin və cəmiyyətin gələcəyinə təsir göstərir."
                        />
                    </SwiperSlide>
                    <SwiperSlide>
                        <BenefitCard
                            icon={SystemicInnovation}
                            title="İnnovasiyanın sistemləşdirilməsi"
                            description="Qurum daxili ideyaları itirmədən toplayır, süni intellekt vasitəsilə strukturlaşdırır və prioritetləşdirir."
                        />
                    </SwiperSlide>
                </Swiper>
                <Button variant={ButtonVariantsEnum.FILLED} className="mb-14 block sm:hidden" onClick={() => dispatch(toggleSidebarView())}>İdeyanı reallaşdır</Button>
                <span className="mt-auto mb-4 md:mb-0 text14px400 text-gray-200 text-center md:text-left sm:text-white sm:text-18px500">@2025. AZSOFTWARE</span>
            </div>
        </div>

    );
};

export default LoginSidebar;

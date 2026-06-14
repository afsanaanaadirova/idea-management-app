import Image from './ui/shared/Image'
import Button from './ui/shared/Button';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getCookie } from './app/utils/cookies';
import { ActorTypeEnum } from './data/enum/actor_type.enum';

function NotFound() {
    const navigate = useNavigate();
    const [seconds, setSeconds] = useState(5);
    const actor = Number(getCookie("actorTypeId")) as ActorTypeEnum;

    useEffect(() => {
        if (seconds === 0) {
            if (actor === ActorTypeEnum.ADMIN) {
                navigate('/adjustments');
            } else {
                navigate('/ideas');
            }

            return;
        }

        const timer = setTimeout(() => {
            setSeconds(prev => prev - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [seconds, navigate]);

    return (
        <div className='w-full h-screen bg-blue-500 flex flex-col gap-10 justify-center items-center'>
            <Image url="/public/AzconLogoWithoutText.svg" name='not-found' className='size-60' />
            <h1 className='text-40px600 text-white'>Bu səhifə mövcud deyil.</h1>
            <p className='text-24px600 text-white'>{seconds} saniyə sonra ana səhifəyə yönləndiriləcəksiniz.</p>

            <Button
                type="button"
                className="w-52 h-14 rounded-2xl text-blue-500 bg-white text-18px600 cursor-pointer"
                onClick={() => {
                    navigate('/ideas');
                }}
            >
                Ana səhifəyə qayıt
            </Button>
        </div>
    )
}

export default NotFound


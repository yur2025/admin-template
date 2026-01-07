import Link from 'next/link';
import { IoCartOutline } from 'react-icons/io5';

export const CartButton = () => {
    const loaded = true; // Replace with actual loaded state
    const totalItemsInCart = 3; // Replace with actual cart item count
    return (
        <Link href='#' className="mx-2">
            <div className="relative">
                {(loaded && totalItemsInCart > 0) && (
                    <span className="fade-in absolute text-xs px-1 rounded-full font-bold -top-2 -right-2 bg-blue-700 text-white">
                        {totalItemsInCart}
                    </span>
                )}
                <IoCartOutline className="w-5 h-5" />
            </div>
        </Link>
    )
}

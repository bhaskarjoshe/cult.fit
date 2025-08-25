from .auth import router as auth_router
from .bookings import router as bookings_router
from .centers import router as centers_router
from .passes import router as passes_router
from .pass_booking import router as pass_booking_router

__all__ = [
    "auth_router",
    "bookings_router",
    "centers_router",
    "passes_router",
    "pass_booking_router",
]

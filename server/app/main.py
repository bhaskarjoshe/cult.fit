from app.config.db import Base, engine
from app.routes import auth, bookings, centers, passes, pass_booking
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(centers.router, prefix="/api/centers", tags=["centers"])
app.include_router(bookings.router, prefix="/api/bookings", tags=["bookings"])
app.include_router(passes.router, prefix="/api/passes", tags=["passes"])
app.include_router(pass_booking.router, prefix="/api/pass_booking", tags=["pass_booking"])

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"Hello": "World"}

import os
import smtplib
import ssl
from datetime import date
from email.message import EmailMessage
from typing import Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


load_dotenv()

app = FastAPI(title="API JoyTime")


# Adresse de ton frontend React.
# En production, remplace-la par le véritable domaine.
frontend_origin = os.getenv(
    "FRONTEND_ORIGIN",
    "http://localhost:5173",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin],
    allow_credentials=True,
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)


class ReservationRequest(BaseModel):
    nom: str = Field(min_length=2, max_length=100)
    telephone: str = Field(pattern=r"^[0-9]{8}$")
    date: date
    formule: Literal[
        "Pack Playground",
        "Pack PlayStation",
        "Pack Tentation",
        "Pack JOYTIME",
    ]
    nombrePersonnes: int = Field(ge=6, le=100)
    message: str | None = Field(default=None, max_length=1000)


def envoyer_email_reservation(reservation: ReservationRequest) -> None:
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "465"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    mail_to = os.getenv("MAIL_TO")

    if not all(
        [
            smtp_host,
            smtp_user,
            smtp_password,
            mail_to,
        ]
    ):
        raise RuntimeError(
            "La configuration SMTP du serveur est incomplète."
        )

    message_client = reservation.message or "Aucun message complémentaire."

    email = EmailMessage()
    email["Subject"] = (
        f"Nouvelle réservation anniversaire - {reservation.nom}"
    )
    email["From"] = smtp_user
    email["To"] = mail_to

    email.set_content(
        f"""
Une nouvelle demande de réservation anniversaire a été envoyée.

Nom et prénom : {reservation.nom}
Téléphone : {reservation.telephone}
Date souhaitée : {reservation.date.strftime("%d/%m/%Y")}
Formule : {reservation.formule}
Nombre de personnes : {reservation.nombrePersonnes}

Message complémentaire :
{message_client}
""".strip()
    )

    ssl_context = ssl.create_default_context()

    # Configuration habituelle pour un serveur SMTP SSL sur le port 465.
    if smtp_port == 465:
        with smtplib.SMTP_SSL(
            smtp_host,
            smtp_port,
            context=ssl_context,
            timeout=15,
        ) as smtp:
            smtp.login(smtp_user, smtp_password)
            smtp.send_message(email)

    # Configuration habituelle STARTTLS, par exemple sur le port 587.
    else:
        with smtplib.SMTP(
            smtp_host,
            smtp_port,
            timeout=15,
        ) as smtp:
            smtp.ehlo()
            smtp.starttls(context=ssl_context)
            smtp.ehlo()
            smtp.login(smtp_user, smtp_password)
            smtp.send_message(email)


@app.post(
    "/api/reservations",
    status_code=status.HTTP_201_CREATED,
)
def creer_reservation(reservation: ReservationRequest):
    if reservation.date <= date.today():
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="La date de réservation doit être ultérieure à aujourd'hui.",
        )

    try:
        envoyer_email_reservation(reservation)

    except (smtplib.SMTPException, OSError, RuntimeError) as error:
        # Ne renvoie pas les détails SMTP au navigateur.
        print(f"Erreur pendant l'envoi du mail : {error}")

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Le serveur n'a pas pu envoyer la réservation.",
        ) from error

    return {
        "message": "La demande de réservation a été envoyée."
    }
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getSiteSettings, getSmallGroupById } from "@/sanity/fetch";
import { formatLabels, typeLabels } from "@/lib/smallGroups";

interface JoinGroupBody {
  groupId?: string;
  firstName?: string;
  lastNamePaternal?: string;
  lastNameMaternal?: string;
  age?: string;
  email?: string;
  phone?: string;
  website?: string;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as JoinGroupBody;

    if (body.website) {
      return NextResponse.json({ ok: true });
    }

    const {
      groupId,
      firstName,
      lastNamePaternal,
      lastNameMaternal,
      age,
      email,
      phone,
    } = body;

    if (
      !groupId ||
      !firstName?.trim() ||
      !lastNamePaternal?.trim() ||
      !lastNameMaternal?.trim() ||
      !age?.trim() ||
      !email?.trim() ||
      !phone?.trim()
    ) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    const ageNum = Number(age);
    if (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120) {
      return NextResponse.json({ error: "Edad inválida." }, { status: 400 });
    }

    if (!isValidEmail(email.trim())) {
      return NextResponse.json({ error: "Correo electrónico inválido." }, { status: 400 });
    }

    const group = await getSmallGroupById(groupId);
    if (!group) {
      return NextResponse.json({ error: "Grupo no encontrado." }, { status: 404 });
    }

    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.JOIN_GROUP_FROM_EMAIL;

    if (!resendKey || !fromEmail) {
      console.error("Missing RESEND_API_KEY or JOIN_GROUP_FROM_EMAIL");
      return NextResponse.json(
        { error: "El servicio de correo no está configurado." },
        { status: 503 }
      );
    }

    const settings = await getSiteSettings();
    const fullName = `${firstName.trim()} ${lastNamePaternal.trim()} ${lastNameMaternal.trim()}`;

    const resend = new Resend(resendKey);

    // Resend sandbox (onboarding@resend.dev) only delivers to your Resend account email.
    // Set JOIN_GROUP_DEV_TO to that address while testing without a verified domain.
    const isSandbox = fromEmail.includes("@resend.dev");
    const recipient =
      process.env.JOIN_GROUP_DEV_TO?.trim() || group.leaderEmail;

    const text = [
      `Nueva solicitud para unirse: ${group.name}`,
      "",
      `Nombre: ${fullName}`,
      `Edad: ${ageNum}`,
      `Correo: ${email.trim()}`,
      `Teléfono: ${phone.trim()}`,
      "",
      `Tipo: ${typeLabels[group.type]} | Formato: ${formatLabels[group.format]}`,
      `Horario: ${group.schedule}`,
      `Líder(es): ${group.leaders}`,
      ...(process.env.JOIN_GROUP_DEV_TO
        ? ["", `(Modo prueba — destinatario real del grupo: ${group.leaderEmail})`]
        : []),
    ].join("\n");

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: recipient,
      // BCC skipped in sandbox — Resend only allows delivery to your account email
      ...(!isSandbox && settings.email ? { bcc: settings.email } : {}),
      subject: `Nueva solicitud — ${group.name}`,
      text,
    });

    if (error) {
      console.error("Resend error:", error);
      const message =
        error.message?.includes("domain is not verified")
          ? "El dominio de correo no está verificado en Resend. Para pruebas locales, usa onboarding@resend.dev como remitente."
          : "No se pudo enviar el correo. Intenta de nuevo más tarde.";
      return NextResponse.json({ error: message }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Join group error:", error);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}

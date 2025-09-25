import { Request, Response, NextFunction } from "express";
import MercadoPagoConfig, { Payment, Preference } from "mercadopago";
import dotenv from "dotenv";
dotenv.config();
const client = new MercadoPagoConfig({ accessToken: process.env.MP_ACCESSTOKEN as string });
const vpsBackendUrl = process.env.VPS_BACKEND_URL as string;
const vpsFrontendUrl = process.env.VPS_FRONTEND_URL as string;
export class MPController {
    static async createPreference(req: Request, res: Response, next: NextFunction) {
        try {
            const { products } = req.body;
            //console.log(products);
            const items = products.map((product: any) => {
                return {
                    id: String(product.id) || "",
                    title: product.title,
                    quantity: product.quantity,
                    unit_price: product.price,
                    currency_id: "ARS",
                }
            });
            const body = {
                items,
                back_urls: {
                    success: `${vpsFrontendUrl}/checkout/success`,
                    failure: `${vpsFrontendUrl}/checkout/failure`,
                    pending: `${vpsFrontendUrl}/checkout/pending`
                },
                auto_return: "approved",
                notification_url: `${vpsBackendUrl}/checkout/mercadopago/webhook` 
            };
            const preference = await new Preference(client).create({ body });
            res.status(200).json({ init_point: preference.init_point, id: preference.id });
        } catch (err: any) {
            next(err);
        }
    }
    static async webhook(req: Request, res: Response, next: NextFunction) {
        try {
            const notificationBody = req.body;
            const { type, data } = notificationBody;
            if (type === "payment") {
                const paymentApi = new Payment(client);
                const getPaymentInfo = await paymentApi.get({ id: data.id });
            }
            console.log(`Info de pago verificada`);
            res.sendStatus(200);
        } catch (err: any) {
            next(err);
        }
    }
    static async success(req: Request, res: Response, next: NextFunction) {
        try {
            const data = req.query;
            //console.log(data);
        } catch (err: any) {
            next(err);
        }
    }
    static async failure(req: Request, res: Response, next: NextFunction) {
        try {

        } catch (err: any) {
            next(err);
        }
    }
    static async pending(req: Request, res: Response, next: NextFunction) {

    }
}
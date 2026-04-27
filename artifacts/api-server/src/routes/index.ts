import { Router, type IRouter } from "express";
import healthRouter from "./health";
import groupsRouter from "./groups";
import resultsRouter from "./results";

const router: IRouter = Router();

router.use(healthRouter);
router.use(groupsRouter);
router.use(resultsRouter);

export default router;

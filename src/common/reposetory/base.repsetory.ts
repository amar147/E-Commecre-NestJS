import { Injectable } from "@nestjs/common";
import { QueryOptions, UpdateQuery ,QueryFilter, UpdateWithAggregationPipeline, MongooseBaseQueryOptions } from "mongoose";
import { MongooseUpdateQueryOptions } from "mongoose";
import { ProjectionType } from "mongoose";
import { InsertManyOptions } from "mongoose";
import { AnyKeys, CreateOptions, HydratedDocument, Model } from "mongoose";
import { IPaginate } from "../interface/paginate.interface.js";
    @Injectable()
    export abstract class DatabaseRepository<TRawDocType> {
    constructor(protected readonly model: Model<TRawDocType>) {}

    // ===================== CREATE ===================== //

    create({
        data,
        options,
    }: {
        data: AnyKeys<TRawDocType>;
        options?: CreateOptions;
    }): Promise<HydratedDocument<TRawDocType>>;
    create({
        data,
        options,
    }: {
        data: AnyKeys<TRawDocType>[];
        options?: CreateOptions;
    }): Promise<HydratedDocument<TRawDocType>[]>;
    async create({
        data,
        options,
    }: {
        data: AnyKeys<TRawDocType> | AnyKeys<TRawDocType>[];
        options?: CreateOptions;
    }): Promise<HydratedDocument<TRawDocType> | HydratedDocument<TRawDocType>[]> {
        return await this.model.create(data as any, options);
    }

    async createOne({
    data,
    options = {},
    }: {
    data: AnyKeys<TRawDocType>;
    options?: CreateOptions;
    }): Promise<HydratedDocument<TRawDocType>> {
    const docs = await this.model.create([data] as any, options);
    return docs[0] as HydratedDocument<TRawDocType>;
    }

    async insertMany({
    data,
    options,
    }: {
    data: AnyKeys<TRawDocType>[];
    options?: InsertManyOptions;
    }): Promise<HydratedDocument<TRawDocType>[]> {
    const docs = await this.model.insertMany(data as any, options as any);
    return docs as unknown as HydratedDocument<TRawDocType>[];
    }

    // ===================== FINDERS ===================== //

    async findById({
        id,
        projection,
        options,
    }: {
        id: string;
        projection?: ProjectionType<TRawDocType>;
        options?: QueryOptions<TRawDocType>;
    }): Promise<HydratedDocument<TRawDocType> | null> {
        return await this.model.findById(id, projection, options);
    }

    async findOne({
        filter,
        projection,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        projection?: ProjectionType<TRawDocType>;
        options?: QueryOptions<TRawDocType>;
    }): Promise<HydratedDocument<TRawDocType> | null> {
        return await this.model.findOne(filter, projection, options);
    }

    async find({
        filter = {},
        projection,
        options,
    }: {
        filter?: QueryFilter<TRawDocType>;
        projection?: ProjectionType<TRawDocType>;
        options?: QueryOptions<TRawDocType>;
    }): Promise<HydratedDocument<TRawDocType>[]> {
        return await this.model.find(filter, projection, options);
    }

    async paginate({
        filter = {},
        query = {},
        projection,
        options,
    }: {
        filter?: QueryFilter<TRawDocType>;
        query?: { page?: number; limit?: number };
        projection?: ProjectionType<TRawDocType>;
        options?: QueryOptions<TRawDocType>;
    }): Promise<IPaginate<HydratedDocument<TRawDocType>>> {
        const page = query.page && query.page > 0 ? query.page : 1;
        const limit = query.limit && query.limit > 0 ? query.limit : 10;
        const skip = (page - 1) * limit;

        const [data, total] = await Promise.all([
            this.model.find(filter, projection, { ...options, skip, limit }),
            this.model.countDocuments(filter),
        ]);

        return {
            data,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit) || 1,
        };
    }

    // ===================== UPDATE ===================== //

    async findByIdAndUpdate({
        id,
        update,
        options = { new: true, runValidators: true },
    }: {
        id: string;
        update: UpdateQuery<TRawDocType>;
        options?: QueryOptions<TRawDocType>;
    }): Promise<HydratedDocument<TRawDocType> | null> {
        return await this.model.findByIdAndUpdate(id, update, options);
    }

    async findOneAndUpdate({
        filter,
        update,
        options = { new: true, runValidators: true },
    }: {
        filter: QueryFilter<TRawDocType>;
        update: UpdateQuery<TRawDocType>;
        options?: QueryOptions<TRawDocType>;
    }): Promise<HydratedDocument<TRawDocType> | null> {
        return await this.model.findOneAndUpdate(filter, update, options);
    }

    async updateOne({
        filter,
        update,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        update: UpdateQuery<TRawDocType> | UpdateWithAggregationPipeline;
        options?: MongooseUpdateQueryOptions<TRawDocType>;
    }) {
        return await this.model.updateOne(filter, update, options);
    }

    async updateMany({
        filter,
        update,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        update: UpdateQuery<TRawDocType> | UpdateWithAggregationPipeline;
        options?: MongooseUpdateQueryOptions<TRawDocType>;
    }) {
        return await this.model.updateMany(filter, update, options);
    }

    // ===================== DELETE ===================== //

    async findByIdAndDelete({
        id,
        options,
    }: {
        id: string;
        options?: QueryOptions<TRawDocType>;
    }): Promise<HydratedDocument<TRawDocType> | null> {
        return await this.model.findByIdAndDelete(id, options);
    }

    async findOneAndDelete({
        filter,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        options?: QueryOptions<TRawDocType>;
    }): Promise<HydratedDocument<TRawDocType> | null> {
        return await this.model.findOneAndDelete(filter, options);
    }

    async deleteOne({
        filter,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        options?: MongooseBaseQueryOptions<TRawDocType>;
    }) {
        return await this.model.deleteOne(filter, options);
    }

    async deleteMany({
        filter,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        options?: MongooseBaseQueryOptions<TRawDocType>;
    }) {
        return await this.model.deleteMany(filter, options);
    }

    // ===================== UTILITIES ===================== //

    async exists({
        filter,
    }: {
        filter: QueryFilter<TRawDocType>;
    }): Promise<{ _id: unknown } | null> {
        return await this.model.exists(filter);
    }

    async countDocuments({
        filter = {},
    }: {
        filter?: QueryFilter<TRawDocType>;
    }): Promise<number> {
        return await this.model.countDocuments(filter);
    }
    }
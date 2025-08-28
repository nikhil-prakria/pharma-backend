import { Request, Response, NextFunction } from "express";
import { Event, IEvent } from "../model/event.model";
import { ApiError } from "../utils/apiError";
import { ApiResponse } from "../utils/apiResponse";

// Create new event
export const createEvent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      title,
      description,
      startDate,
      endDate,
      location,
      imageUrl,
      organizer,
      capacity,
      price,
      category,
    } = req.body;

    if (!title || !description || !startDate || !endDate || !location || !organizer || !category) {
      throw new ApiError("Title, description, startDate, endDate, location, organizer, and category are required",400);
    }

    if (new Date(startDate) >= new Date(endDate)) {
      throw new ApiError("End date must be after start date",400);
    }

    const event = await Event.create({
      title,
      description,
      startDate,
      endDate,
      location,
      imageUrl,
      organizer,
      capacity,
      price,
      category,
    });

    return res.status(201).json(
      new ApiResponse(201, event, "Event created successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get all events with pagination, filtering, and sorting
export const getAllEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const category = req.query.category as string;
    const search = req.query.search as string;
    const isActive = req.query.isActive as string;
    const upcoming = req.query.upcoming as string;
    const sortBy = req.query.sortBy as string || "startDate";
    const sortOrder = req.query.sortOrder as string || "asc";

    const skip = (page - 1) * limit;

    let query: any = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { organizer: { $regex: search, $options: "i" } },
      ];
    }

    if (isActive !== undefined) {
      query.isActive = isActive === "true";
    }

    if (upcoming === "true") {
      query.startDate = { $gte: new Date() };
    }

    const sortOptions: any = {};
    sortOptions[sortBy] = sortOrder === "desc" ? -1 : 1;

    const events = await Event.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const total = await Event.countDocuments(query);

    return res.status(200).json(
      new ApiResponse(200, {
        events,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      })
    );
  } catch (error) {
    next(error);
  }
};

// Get upcoming events for public display
export const getUpcomingEvents = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const limit = parseInt(req.query.limit as string) || 6;

    const events = await Event.find({
      startDate: { $gte: new Date() },
      isActive: true,
    })
      .sort({ startDate: 1 })
      .limit(limit);

    return res.status(200).json(
      new ApiResponse(200, events, "Upcoming events retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get single event by ID
export const getEventById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const event = await Event.findById(id);

    if (!event) {
      throw new ApiError("Event not found",404);
    }

    return res.status(200).json(
      new ApiResponse(200, event, "Event retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Update event
export const updateEvent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      startDate,
      endDate,
      location,
      imageUrl,
      organizer,
      capacity,
      price,
      category,
      isActive,
    } = req.body;

    if (startDate && endDate && new Date(startDate) >= new Date(endDate)) {
      throw new ApiError("End date must be after start date",400);
    }

    const updateData: any = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (startDate) updateData.startDate = startDate;
    if (endDate) updateData.endDate = endDate;
    if (location) updateData.location = location;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    if (organizer) updateData.organizer = organizer;
    if (capacity !== undefined) updateData.capacity = capacity;
    if (price !== undefined) updateData.price = price;
    if (category) updateData.category = category;
    if (isActive !== undefined) updateData.isActive = isActive;

    const event = await Event.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!event) {
      throw new ApiError("Event not found",404);
    }

    return res.status(200).json(
      new ApiResponse(200, event, "Event updated successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Delete event
export const deleteEvent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      throw new ApiError("Event not found",404);
    }

    return res.status(200).json(
      new ApiResponse(200, {}, "Event deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Get events by category
export const getEventsByCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { category } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const skip = (page - 1) * limit;

    const events = await Event.find({ category, isActive: true })
      .sort({ startDate: 1 })
      .skip(skip)
      .limit(limit);

    const total = await Event.countDocuments({ category, isActive: true });

    return res.status(200).json(
      new ApiResponse(200, {
        events,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      })
    );
  } catch (error) {
    next(error);
  }
};

// Get all event categories
export const getAllEventCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categories = await Event.distinct("category");

    return res.status(200).json(
      new ApiResponse(200, categories, "Event categories retrieved successfully")
    );
  } catch (error) {
    next(error);
  }
};

// Toggle event active status
export const toggleEventStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const event = await Event.findById(id);

    if (!event) {
      throw new ApiError("Event not found",404);
    }

    event.isActive = !event.isActive;
    await event.save();

    return res.status(200).json(
      new ApiResponse(200, event, "Event status toggled successfully")
    );
  } catch (error) {
    next(error);
  }
};

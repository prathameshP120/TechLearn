import { toast } from "react-hot-toast";
import { setProgress } from "../../slices/loadingBarSlice";
import { apiConnector } from "../apiConnector";
import { courseEndpoints } from "../apis";

const {
  COURSE_DETAILS_API,
  COURSE_CATEGORIES_API,
  CREATE_CATEGORY_API,
  GET_ALL_COURSE_API,
  CREATE_COURSE_API,
  EDIT_COURSE_API,
  CREATE_SECTION_API,
  CREATE_SUBSECTION_API,
  UPDATE_SECTION_API,
  UPDATE_SUBSECTION_API,
  DELETE_SECTION_API,
  DELETE_SUBSECTION_API,
  GET_ALL_INSTRUCTOR_COURSES_API,
  DELETE_COURSE_API,
  GET_FULL_COURSE_DETAILS_AUTHENTICATED,
  CREATE_RATING_API,
  LECTURE_COMPLETION_API,
  ADD_COURSE_TO_CATEGORY_API,
  SEARCH_COURSES_API,
} = courseEndpoints;

// Helper to safely extract error message
const getErrorMessage = (error) =>
  error?.response?.data?.message || error.message || "Something went wrong";

// -------------------- COURSES --------------------

export const getAllCourses = async () => {
  const toastId = toast.loading("Loading...");
  let result = [];
  try {
    const response = await apiConnector("GET", GET_ALL_COURSE_API);
    if (!response?.data?.success) throw new Error("Could not fetch courses");
    result = response.data.data;
  } catch (error) {
    console.error("GET_ALL_COURSE_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

export const fetchCourseDetails = async (courseId, dispatch) => {
  dispatch(setProgress(50));
  let result = null;
  try {
    const response = await apiConnector("POST", COURSE_DETAILS_API, { courseId });
    if (!response?.data?.success) throw new Error(response?.data?.message);
    result = response.data.data[0];
  } catch (error) {
    console.error("COURSE_DETAILS_API ERROR:", error);
    result = null;
    toast.error(getErrorMessage(error));
  }
  dispatch(setProgress(100));
  return result;
};

export const fetchCourseCategories = async () => {
  let result = [];
  try {
    const response = await apiConnector("GET", COURSE_CATEGORIES_API);
    if (!response?.data?.success) throw new Error("Could not fetch categories");
    result = response.data.data;
  } catch (error) {
    console.error("COURSE_CATEGORIES_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  return result;
};

// -------------------- CREATE / EDIT COURSE --------------------

export const addCourseDetails = async (data, token) => {
  const toastId = toast.loading("Loading...");
  let result = null;
  try {
    const response = await apiConnector("POST", CREATE_COURSE_API, data, {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not add course");
    toast.success("Course added successfully");
    result = response.data.data;
  } catch (error) {
    console.error("CREATE_COURSE_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

export const editCourseDetails = async (data, token) => {
  const toastId = toast.loading("Loading...");
  let result = null;
  try {
    const response = await apiConnector("POST", EDIT_COURSE_API, data, {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not update course");
    toast.success("Course updated successfully");
    result = response.data.data;
  } catch (error) {
    console.error("EDIT_COURSE_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

// -------------------- SECTIONS / SUBSECTIONS --------------------

export const createSection = async (data, token) => {
  const toastId = toast.loading("Loading...");
  let result = null;
  try {
    const response = await apiConnector("POST", CREATE_SECTION_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not create section");
    toast.success("Section created");
    result = response.data.updatedCourse;
  } catch (error) {
    console.error("CREATE_SECTION_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

export const createSubSection = async (data, token) => {
  const toastId = toast.loading("Uploading...");
  let result = null;
  try {
    const response = await apiConnector("POST", CREATE_SUBSECTION_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not add lecture");
    toast.success("Lecture added");
    result = response.data.data;
  } catch (error) {
    console.error("CREATE_SUBSECTION_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

export const updateSection = async (data, token) => {
  const toastId = toast.loading("Loading...");
  let result = null;
  try {
    const response = await apiConnector("POST", UPDATE_SECTION_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not update section");
    toast.success("Section updated");
    result = response.data.updatedCourse;
  } catch (error) {
    console.error("UPDATE_SECTION_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

export const updateSubSection = async (data, token) => {
  const toastId = toast.loading("Loading...");
  let result = null;
  try {
    const response = await apiConnector("POST", UPDATE_SUBSECTION_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not update lecture");
    toast.success("Lecture updated");
    result = response.data.data;
  } catch (error) {
    console.error("UPDATE_SUBSECTION_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

// -------------------- DELETE --------------------

export const deleteSection = async (data, token) => {
  const toastId = toast.loading("Deleting...");
  let result = null;
  try {
    const response = await apiConnector("POST", DELETE_SECTION_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not delete section");
    toast.success("Section deleted");
    result = response.data.updatedCourse;
  } catch (error) {
    console.error("DELETE_SECTION_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

export const deleteSubSection = async (data, token) => {
  const toastId = toast.loading("Deleting...");
  let result = null;
  try {
    const response = await apiConnector("POST", DELETE_SUBSECTION_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not delete lecture");
    toast.success("Lecture deleted");
    result = response.data.data;
  } catch (error) {
    console.error("DELETE_SUBSECTION_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

// -------------------- OTHER --------------------

export const fetchInstructorCourses = async (token) => {
  const toastId = toast.loading("Loading...");
  let result = [];
  try {
    const response = await apiConnector("GET", GET_ALL_INSTRUCTOR_COURSES_API, null, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not fetch courses");
    result = response.data.data;
  } catch (error) {
    console.error("FETCH_INSTRUCTOR_COURSES_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

export const deleteCourse = async (data, token) => {
  const toastId = toast.loading("Deleting course...");
  try {
    const response = await apiConnector("DELETE", DELETE_COURSE_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not delete course");
    toast.success("Course deleted");
  } catch (error) {
    console.error("DELETE_COURSE_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
};

export const getFullDetailsOfCourse = async (courseId, token) => {
  const toastId = toast.loading("Loading...");
  let result = null;
  try {
    const response = await apiConnector("POST", GET_FULL_COURSE_DETAILS_AUTHENTICATED, { courseId }, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error(response.data.message);
    result = response.data.data;
  } catch (error) {
    console.error("GET_FULL_COURSE_DETAILS_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

// -------------------- LECTURE & RATINGS --------------------

export const markLectureAsComplete = async (data, token) => {
  const toastId = toast.loading("Marking lecture...");
  let result = false;
  try {
    const response = await apiConnector("POST", LECTURE_COMPLETION_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.message) throw new Error(response.data.error);
    toast.success("Lecture completed");
    result = true;
  } catch (error) {
    console.error("MARK_LECTURE_AS_COMPLETE_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return result;
};

export const createRating = async (data, token) => {
  const toastId = toast.loading("Loading...");
  let success = false;
  try {
    const response = await apiConnector("POST", CREATE_RATING_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not create rating");
    toast.success("Rating posted");
    success = true;
  } catch (error) {
    console.error("CREATE_RATING_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return success;
};

export const addCourseToCategory = async (data, token) => {
  const toastId = toast.loading("Adding course...");
  let success = false;
  try {
    const response = await apiConnector("POST", ADD_COURSE_TO_CATEGORY_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not add course to category");
    toast.success("Course added to category");
    success = true;
  } catch (error) {
    console.error("ADD_COURSE_TO_CATEGORY_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return success;
};

export const searchCourses = async (searchQuery, dispatch) => {
  dispatch(setProgress(50));
  let result = null;
  try {
    const response = await apiConnector("POST", SEARCH_COURSES_API, { searchQuery });
    if (!response?.data?.success) throw new Error("Could not search courses");
    result = response.data.data;
  } catch (error) {
    console.error("SEARCH_COURSES_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  dispatch(setProgress(100));
  return result;
};

export const createCategory = async (data, token) => {
  const toastId = toast.loading("Creating category...");
  let success = false;
  try {
    const response = await apiConnector("POST", CREATE_CATEGORY_API, data, {
      Authorization: `Bearer ${token}`,
    });
    if (!response?.data?.success) throw new Error("Could not create category");
    toast.success("Category created");
    success = true;
  } catch (error) {
    console.error("CREATE_CATEGORY_API ERROR:", error);
    toast.error(getErrorMessage(error));
  }
  toast.dismiss(toastId);
  return success;
};

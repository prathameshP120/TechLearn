import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { addCourseDetails, editCourseDetails, fetchCourseCategories } from '.././../../../../services/operations/courseDetailsAPI';
 import { HiOutlineCurrencyRupee } from 'react-icons/hi';
//import { BiUpload } from 'react-icons/bi';
import RequirementField from './RequirementField'; 
import { setStep, setCourse, setEditCourse} from '../../../../../slices/courseSlice'; 
import IconBtn from '../../../../common/IconBtn'; 
import { COURSE_STATUS } from '../../../../../utils/constants'; 
import { toast } from 'react-hot-toast'; 
import Upload from './Upload';
import ChipInput from './ChipInput';
const CourseInformationForm = () => {
    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        formState: { errors },
    } = useForm()

    const dispatch = useDispatch()
    const { token } = useSelector((state) => state.auth)
    const { course, editCourse } = useSelector((state) => state.course)
    const [loading, setLoading] = useState(false)
    const [courseCategories, setCourseCategories] = useState([])

    useEffect(() => {
        const getCategories = async () => {
            setLoading(true)
            const categories = await fetchCourseCategories()
            if (categories.length > 0) setCourseCategories(categories)
            setLoading(false)
        }

        if (editCourse && course) {
            setValue("courseTitle", course.courseName)
            setValue("courseShortDesc", course.courseDescription)
            setValue("coursePrice", course.price)
            setValue("courseTags", course.tag)
            setValue("courseBenefits", course.whatYouWillLearn)
            setValue("courseCategory", course.category)
            setValue("courseRequirements", course.instructions)
            setValue("courseImage", course.thumbnail)
        }

        getCategories()
    }, [editCourse, course, setValue])

    const isFormUpdated = () => {
        const currentValues = getValues()
        if (
            currentValues.courseTitle !== course.courseName ||
            currentValues.courseShortDesc !== course.courseDescription ||
            currentValues.coursePrice !== course.price ||
            currentValues.courseTags.toString() !== course.tag.toString() ||
            currentValues.courseBenefits !== course.whatYouWillLearn ||
            currentValues.courseCategory._id !== course.category._id ||
            currentValues.courseImage !== course.thumbnail ||
            currentValues.courseRequirements.toString() !== course.instructions.toString()
        )
            return true
        return false
    }

    const onSubmit = async (data) => {
        try {
            setLoading(true)
            let formData = new FormData()

            if (editCourse) {
                if (!isFormUpdated()) {
                    toast.error("No changes made so far")
                    setLoading(false)
                    return
                }

                const currentValues = getValues()
                formData.append("courseId", course._id)
                if (currentValues.courseTitle !== course.courseName)
                    formData.append("courseName", data.courseTitle)
                if (currentValues.courseShortDesc !== course.courseDescription)
                    formData.append("courseDescription", data.courseShortDesc)
                if (currentValues.coursePrice !== course.price)
                    formData.append("price", data.coursePrice)
                if (currentValues.courseBenefits !== course.whatYouWillLearn)
                    formData.append("whatYouWillLearn", data.courseBenefits)
                if (currentValues.courseCategory._id !== course.category._id)
                    formData.append("category", data.courseCategory)
                if (currentValues.courseRequirements.toString() !== course.instructions.toString())
                    formData.append("instructions", JSON.stringify(data.courseRequirements))

                const result = await editCourseDetails(formData, token)
                if (result) {
                    dispatch(setEditCourse(false))
                    dispatch(setStep(2))
                    dispatch(setCourse(result))
                    toast.success("Course updated successfully")
                }
            } else {
                // Add new course
                formData.append("courseName", data.courseTitle)
                formData.append("courseDescription", data.courseShortDesc)
                formData.append("price", data.coursePrice)
                formData.append("whatYouWillLearn", data.courseBenefits)
                formData.append("category", data.courseCategory)
                formData.append("instructions", JSON.stringify(data.courseRequirements))
                formData.append("status", COURSE_STATUS.DRAFT)
                formData.append("tag", JSON.stringify(data.courseTags))
                formData.append("thumbnailImage", data.courseImage)

                const result = await addCourseDetails(formData, token)
                if (result) {
                    dispatch(setStep(2))
                    dispatch(setCourse(result))
                    toast.success("Course created successfully")
                }
            }
        } catch (error) {
            console.error("Course Submission Error:", error)
            toast.error("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className='space-y-8 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6'
        >
            {/* Course Title */}
            <div className='flex flex-col space-y-2'>
                <label className='text-sm text-richblack-5' htmlFor='courseTitle'>
                    Course Title<sup className='text-pink-200'>*</sup>
                </label>
                <input
                    id='courseTitle'
                    placeholder='Enter Course Title'
                    {...register("courseTitle", { required: true })}
                    className='form-style w-full'
                />
                {errors.courseTitle && (
                    <span className='ml-2 text-xs tracking-wide text-pink-200'>
                        Course Title is required**
                    </span>
                )}
            </div>

            {/* Course Short Description */}
            <div className='flex flex-col space-y-2'>
                <label className='text-sm text-richblack-5' htmlFor='courseShortDesc'>
                    Course Short Description<sup className='text-pink-200'>*</sup>
                </label>
                <textarea
                    id='courseShortDesc'
                    placeholder='Enter Description'
                    {...register("courseShortDesc", { required: true })}
                    className='form-style resize-x-none min-h-[130px] w-full'
                />
                {errors.courseShortDesc && (
                    <span className='ml-2 text-xs tracking-wide text-pink-200'>
                        Course Description is required**
                    </span>
                )}
            </div>

            {/* Price */}
            <div className='relative flex flex-col space-y-2'>
                <label className='text-sm text-richblack-5' htmlFor='coursePrice'>
                    Course Price<sup className='text-pink-200'>*</sup>
                </label>
                <input
                    id='coursePrice'
                    placeholder='Enter Course Price'
                    {...register("coursePrice", { required: true, valueAsNumber: true })}
                    className='form-style w-full !pl-12'
                />
                <HiOutlineCurrencyRupee size={30} className='absolute top-7 text-richblack-400' />
                {errors.coursePrice && (
                    <span className='ml-2 text-xs tracking-wide text-pink-200'>
                        Course Price is required**
                    </span>
                )}
            </div>

            {/* Category */}
            <div className='flex flex-col space-y-2'>
                <label className='text-sm text-richblack-5' htmlFor='courseCategory'>
                    Course Category<sup className='text-pink-200'>*</sup>
                </label>
                <select
                    disabled={editCourse}
                    className='form-style w-full'
                    id='courseCategory'
                    defaultValue=''
                    {...register("courseCategory", { required: true })}
                >
                    <option value='' disabled>
                        Choose a Category
                    </option>
                    {!loading &&
                        courseCategories.map((category, index) => (
                            <option key={index} value={category?._id}>
                                {category?.name}
                            </option>
                        ))}
                </select>
                {errors.courseCategory && (
                    <span className='ml-2 text-xs tracking-wide text-pink-200'>
                        Course Category is required
                    </span>
                )}
            </div>

            {/* Tags */}
            <ChipInput
                label='Tags'
                name='courseTags'
                placeholder='Enter tags and press enter'
                register={register}
                errors={errors}
                setValue={setValue}
                getValues={getValues}
            />

            {/* Upload */}
            <Upload name={"courseImage"} label={"Course Image"} register={register} errors={errors} setValue={setValue} />

            {/* Benefits */}
            <div className='flex flex-col space-y-2'>
                <label className='text-sm text-richblack-5'>
                    Benefits of the course<sup className='text-pink-200'>*</sup>
                </label>
                <textarea
                    id='coursebenefits'
                    placeholder='Enter Benefits of the course'
                    {...register("courseBenefits", { required: true })}
                    className='form-style resize-x-none min-h-[130px] w-full'
                />
                {errors.courseBenefits && (
                    <span className='ml-2 text-xs tracking-wide text-pink-200'>
                        Benefits of the course are required**
                    </span>
                )}
            </div>

            {/* Requirements */}
            <RequirementField
                name='courseRequirements'
                label='Requirements/Instructions'
                register={register}
                errors={errors}
                setValue={setValue}
                getValues={getValues}
            />

            {/* Buttons */}
            <div className='flex justify-end gap-x-2'>
                {editCourse && (
                    <button
                        onClick={() => dispatch(setStep(2))}
                        className='text-[10px] md:text-sm p-2 px-1 font-semibold rounded-md flex items-center gap-x-2 bg-richblack-300'
                        type='button'
                    >
                        Continue Without Saving
                    </button>
                )}
                <IconBtn type='submit' text={!editCourse ? "Next" : "Save Changes"} />
            </div>
        </form>
    )
}
export default CourseInformationForm

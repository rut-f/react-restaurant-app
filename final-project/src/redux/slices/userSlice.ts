import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { NewUserModel } from "../../models/NewUserModel";

export const userSlice = createSlice({
    name: 'userSlice',
    initialState: { userDetails: null as NewUserModel | null },
    reducers: {
        userLogin: (state, action: PayloadAction<NewUserModel>) => {
            state.userDetails = action.payload
        }
    }
})

export const { userLogin } = userSlice.actions
export default userSlice.reducer
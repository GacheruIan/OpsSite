import { useState, useEffect } from 'react'
import { projectAuth, projectStorage, projectFirestore } from '../firebase/config'
import { useAuthContext } from './useAuthContext'

export const useSignup = () => {
  const [isCancelled, setIsCancelled] = useState(false)
  const [error, setError] = useState(null)
  const [isPending, setIsPending] = useState(false)
  const { dispatch } = useAuthContext()

  const signup = async (email, password, displayName, thumbnail) => {
    setError(null)
    setIsPending(true)
  
    try {
      // signup,
      const res = await projectAuth.createUserWithEmailAndPassword(email, password) //signuser up

      if (!res) {
        throw new Error('Could not complete signup')
      }
      
      // upload userthumbnail
      const uploadPath = `thumbnails/${res.user.uid}/${thumbnail.name}`//where to store in our bucket
      const img = await projectStorage.ref(uploadPath).put(thumbnail)
      const imgUrl = await img.ref.getDownloadURL() //url of the uploaded image and use it on update profile

      // add display name to user
      await res.user.updateProfile({ displayName, photoURL: imgUrl })


      // user document -> store current user state and store in firestore(database) users collection
      // add user to firestore
      // use doc method to create a document with the user id
      // and set the user data response.user.data.set
      await projectFirestore.collection('users').doc(res.user.uid).set({
        online: true, //update to false when user logs out
        displayName, // their display name
        photoURL: imgUrl // their profile picture
      }) // shows all users in the firestore database
      
      // dispatch login action
      dispatch({ type: 'LOGIN', payload: res.user })

      if (!isCancelled) {
        setIsPending(false)
        setError(null)
      }
    } 
    catch(err) {
      if (!isCancelled) {
        setError(err.message)
        setIsPending(false)
      }
    }
  }

  useEffect(() => {
    return () => setIsCancelled(true)
  }, [])

  return { signup, error, isPending }
}
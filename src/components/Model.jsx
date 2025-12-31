import { useGLTF } from '@react-three/drei'
import { useEffect } from 'react'

export function Model() {
  const { scene, error } = useGLTF('/model.glb')

  // Log pour débogage
  useEffect(() => {
    if (error) {
      console.error('Erreur de chargement GLB:', error)
    } else {
      console.log('Modèle chargé avec succès')
    }
  }, [error])

  if (error) {
    throw new Error(`Erreur de chargement: ${error.message}`)
  }

  return <primitive object={scene} scale={1} />
}

// Précharge le modèle
useGLTF.preload('/model.glb')
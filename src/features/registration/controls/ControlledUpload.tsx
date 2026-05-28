import { useState } from 'react'
import { Upload, Button, message } from 'antd'
import type { UploadFile, UploadProps } from 'antd/es/upload/interface'
import { useController, type FieldPath } from 'react-hook-form'
import { FieldShell } from './FieldShell'
import type { RegistrationFormValues } from '../schema'

type Props = {
  name: FieldPath<RegistrationFormValues>
  label: string
  help?: string
  required?: boolean
}

const readAsDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })

export const ControlledUpload = ({ name, label, help, required }: Props) => {
  const { field, fieldState } = useController<RegistrationFormValues>({ name })
  const [list, setList] = useState<UploadFile[]>([])

  const beforeUpload: UploadProps['beforeUpload'] = async (file) => {
    if (!file.type.startsWith('image/')) {
      message.error('이미지 파일만 업로드할 수 있습니다')
      return Upload.LIST_IGNORE
    }
    const dataUrl = await readAsDataUrl(file)
    field.onChange(dataUrl)
    setList([
      {
        uid: file.uid,
        name: file.name,
        status: 'done',
        url: dataUrl,
      },
    ])
    return false
  }

  const onRemove = () => {
    field.onChange(undefined)
    setList([])
  }

  return (
    <FieldShell
      label={label}
      htmlFor={name}
      help={help ?? '64×64 이상의 정사각 이미지를 권장합니다'}
      error={fieldState.error?.message}
      required={required}
    >
      <Upload
        listType="picture"
        maxCount={1}
        fileList={list}
        beforeUpload={beforeUpload}
        onRemove={onRemove}
        accept="image/*"
      >
        <Button>이미지 선택</Button>
      </Upload>
    </FieldShell>
  )
}

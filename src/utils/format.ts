const locale = 'en-US'

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))

export const formatDateTime = (value: string) =>
  new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))

export const formatDateAndTimeLines = (value: string) => {
  const date = new Date(value)

  return {
    date: new Intl.DateTimeFormat(locale, {
      month: 'short',
      day: 'numeric',
    }).format(date),
    time: new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date),
  }
}

export const toStatusLabel = (status: string) =>
  `${status.slice(0, 1).toUpperCase()}${status.slice(1)}`

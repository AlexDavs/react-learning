import { isRouteErrorResponse } from 'react-router'

interface RouteErrorDetails {
    status: number
    title: string
    description: string
}

export function getRouteError(error: unknown): RouteErrorDetails {
    const status = isRouteErrorResponse(error) ? error.status : 500

    switch (status) {
        case 400:
            return {
                status,
                title: 'Некорректный запрос',
                description: 'Не удалось обработать запрос. Проверьте введённые данные.',
            }

        case 401:
            return {
                status,
                title: 'Необходима авторизация',
                description: 'Для доступа к этой странице необходимо войти в личный кабинет.',
            }

        case 403:
            return {
                status,
                title: 'Доступ ограничен',
                description: 'У вас недостаточно прав для просмотра этой страницы.',
            }

        case 404:
            return {
                status,
                title: 'Страница не найдена',
                description: 'Запрашиваемая страница не существует или была перемещена.',
            }

        case 429:
            return {
                status,
                title: 'Слишком много запросов',
                description: 'Пожалуйста, подождите немного и попробуйте снова.',
            }

        case 503:
            return {
                status,
                title: 'Сервис временно недоступен',
                description: 'Попробуйте вернуться на сайт немного позже.',
            }

        default:
            return {
                status,
                title: 'Что-то пошло не так',
                description:
                    'Произошла непредвиденная ошибка. Попробуйте обновить страницу или вернуться на главную.',
            }
    }
}

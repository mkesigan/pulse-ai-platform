from pydantic import BaseModel


class UserSettingsCreate(
    BaseModel
):

    default_symbol: str

    ai_model: str

    dashboard_refresh: int

    notifications_enabled: bool


class UserSettingsResponse(
    UserSettingsCreate
):

    id: int

    user_id: int

    class Config:

        from_attributes = True
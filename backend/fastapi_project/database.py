# from motor.motor_asyncio import AsyncIOMotorClient

# MONGO_URL = "mongodb+srv://mohit755p7th_db_user:QzquRJZ0G9Txq2TS@datastorage.x8ndodm.mongodb.net/spirithos?retryWrites=true&w=majority&appName=datastorage"

# client = AsyncIOMotorClient(MONGO_URL)

#database = client.my_database
# P8cHqD7hF7RT7ErZ
# user_collection = database.get_collection("attendance_data")


from supabase import create_client, Client

SUPABASE_URL = "https://sconnftbhdkloiuiunbo.supabase.co"
SUPABASE_KEY = "sb_publishable_7jY2mKUvl2Cepohk7V5WHA_1hPPXm9C"

supabasedb: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
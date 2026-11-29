from alembic import op
import sqlalchemy as sa

revision = 'b7d2a90f4c31'
down_revision = 'c9197db4572c'
branch_labels = None
depends_on = None

def upgrade():
    op.alter_column(
        'mahasiswa',
        'jurusan',
        new_column_name='program_studi',
        existing_type=sa.Text(),
        existing_nullable=False
    )

def downgrade():
    op.alter_column(
        'mahasiswa',
        'program_studi',
        new_column_name='jurusan',
        existing_type=sa.Text(),
        existing_nullable=False
    )

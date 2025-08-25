from sqlalchemy.orm import Session
from app.services.passes_service import get_all_passes, get_pass_by_id
from app.models.passes import Pass


class TestGetAllPasses:
    """Test cases for the get_all_passes service function."""

    def test_get_all_passes_success(self, db_session: Session, setup_passes):
        """Test that it returns a list of all passes."""
        passes = get_all_passes(db_session)
        assert isinstance(passes, list)
        assert len(passes) == 3
        assert all(isinstance(p, Pass) for p in passes)

    def test_get_all_passes_no_passes(self, db_session: Session):
        """Test behavior when there are no passes in the database."""
        passes = get_all_passes(db_session)
        assert isinstance(passes, list)
        assert len(passes) == 0
        

class TestGetPassById:
    """Test cases for the get_pass_by_id service function."""

    def test_get_pass_by_id_success(self, db_session: Session, setup_passes):
        """Test fetching a pass by its ID when it exists."""
        first_pass_id = setup_passes[0].id
        pass_obj = get_pass_by_id(first_pass_id, db_session)
        assert pass_obj is not None
        assert isinstance(pass_obj, Pass)
        assert pass_obj.id == first_pass_id
        assert pass_obj.name == "Elite Pass"

    def test_get_pass_by_id_not_found(self, db_session: Session, setup_passes):
        """Test fetching a pass by an ID that does not exist."""
        non_existent_id = 999
        pass_obj = get_pass_by_id(non_existent_id, db_session)
        assert pass_obj is None

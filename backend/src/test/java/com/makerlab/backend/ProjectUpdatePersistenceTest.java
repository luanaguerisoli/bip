package test.java.com.makerlab.backend;

import com.makerlab.backend.model.ProjectUpdate;
import com.makerlab.backend.repository.ProjectUpdateRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class ProjectUpdatePersistenceTest {

    @Autowired
    private ProjectUpdateRepository projectUpdateRepository;

    @Test
    void shouldPersistLongBase64ImageUrls() {
        String longImageUrl = "data:image/png;base64," + "a".repeat(4000);

        ProjectUpdate update = new ProjectUpdate();
        update.setProjectId(1L);
        update.setContent("Image upload test");
        update.setImageUrl(longImageUrl);

        ProjectUpdate saved = projectUpdateRepository.saveAndFlush(update);

        assertThat(saved.getImageUrl()).isEqualTo(longImageUrl);
    }
}

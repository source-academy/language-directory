import { IRoomScriptDefinition } from "../../types";

export const pythonRoomScript: IRoomScriptDefinition = {
    prologue: "from game import register_room_script as __register_room_script__",
    registration: "__register_room_script__('{name}', {name})",
    nonCode: [
        "\"\"\"[\\s\\S]*?\"\"\"",
        "'''[\\s\\S]*?'''",
        "#[^\\n]*",
        "\"(?:[^\"\\\\\\n]|\\\\.)*\"",
        "'(?:[^'\\\\\\n]|\\\\.)*'",
    ],
    nesting: "indentation",
    declarations: ["^def\\s+(\\w+)", "^(\\w+)\\s*="],
    defaultProgram: `from game import prepend_remote_url, get_screen_width, get_screen_height, load_image, create_image, create_text, create_config, create_rect, add, set_display_size, set_alpha, set_origin

def preload():
    load_image("galaxy", prepend_remote_url("/locations/galaxy/normal.png"))

def create():
    width = get_screen_width()
    height = get_screen_height()
    centre_x = width / 2
    centre_y = height / 2

    image = create_image(centre_x, centre_y, "galaxy")
    image_resized = set_display_size(image, width, height)

    black_tint = create_rect(centre_x, centre_y, width, height, 0x000011, 1)
    black_tint_alpha = set_alpha(black_tint, 0.5)

    text = create_text(centre_x, centre_y, "Unable to fetch mission!", create_config(None))
    text_repos = set_origin(text, 0.5, 0.5)

    add(image_resized)
    add(black_tint_alpha)
    add(text_repos)

def update():
    return None
`
};

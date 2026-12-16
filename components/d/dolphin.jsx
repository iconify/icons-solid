import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/edsc3nbgu.css';
import '../../css/k/ka7zaqygt.css';
import '../../css/w/w78618ibz.css';
import '../../css/u/u_b52kaau.css';
import '../../css/i/ifd1hqbqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="edsc3nbgu wm-shadow"/><path class="ka7zaqygt"/><path class="w78618ibz"/><path class="u_b52kaau"/><path class="ifd1hqbqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:dolphin"} {...others} />);
}

export default Component;

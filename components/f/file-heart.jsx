import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/b4l4yrh0q.css';
import '../../css/f/fxkf5gb0u.css';
import '../../css/u/uub0udbff.css';
import '../../css/d/d4n_e1b6u.css';
import '../../css/z/z1tzwcciw.css';
import '../../css/r/ry8e_o1ro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="b4l4yrh0q wm-shadow"/><path class="fxkf5gb0u"/><path class="uub0udbff"/><path class="d4n_e1b6u"/><path class="z1tzwcciw"/><path class="ry8e_o1ro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:file-heart"} {...others} />);
}

export default Component;

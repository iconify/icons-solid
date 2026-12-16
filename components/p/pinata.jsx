import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i80zdi24s.css';
import '../../css/j/jn2w5mbvs.css';
import '../../css/j/jwmoasbhz.css';
import '../../css/v/v103tni8y.css';
import '../../css/m/mhmmsrnnh.css';
import '../../css/j/j4bj5kdvd.css';
import '../../css/a/a650kcb2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="i80zdi24s wm-shadow"/><path class="jn2w5mbvs wm-a"/><path class="jwmoasbhz wm-a"/><path class="v103tni8y wm-a"/><path class="mhmmsrnnh wm-a"/><path class="j4bj5kdvd wm-a"/><path class="a650kcb2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:pinata"} {...others} />);
}

export default Component;

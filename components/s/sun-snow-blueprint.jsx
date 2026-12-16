import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/a/adzb_xbom.css';
import '../../css/d/d_gptljuz.css';
import '../../css/f/fy6byjbvz.css';
import '../../css/o/o303o0b9r.css';
import '../../css/q/qz7hqtb-n.css';
import '../../css/j/je3y77b8s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="adzb_xbom wm-deco"/><path class="d_gptljuz wm-deco"/><path class="fy6byjbvz wm-deco"/><path class="o303o0b9r wm-k"/><path class="qz7hqtb-n wm-a"/><path class="je3y77b8s wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sun-snow-blueprint"} {...others} />);
}

export default Component;

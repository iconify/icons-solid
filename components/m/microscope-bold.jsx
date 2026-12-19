import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/br_i0dbwb.css';
import '../../css/r/r0ol99b_o.css';
import '../../css/l/lrc_m8b-f.css';
import '../../css/a/aeer5x4ni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="br_i0dbwb"/><path class="r0ol99b_o"/><path class="lrc_m8b-f"/><path class="aeer5x4ni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microscope-bold"} {...others} />);
}

export default Component;

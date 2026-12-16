import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dtzrgd2_v.css';
import '../../css/b/bpms0i0et.css';
import '../../css/u/uxlxe02kk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dtzrgd2_v"/><path class="bpms0i0et wm-a"/><path class="uxlxe02kk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ferris-wheel"} {...others} />);
}

export default Component;

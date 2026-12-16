import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c_lkmuk0f.css';
import '../../css/w/w52kwmr0c.css';
import '../../css/j/jnxrsmxwr.css';
import '../../css/c/cddh9ri-b.css';
import '../../css/a/a0ihfo1gv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c_lkmuk0f wm-k"/><path class="w52kwmr0c wm-k"/><path class="jnxrsmxwr wm-k"/><path class="cddh9ri-b wm-k"/><path class="a0ihfo1gv wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:beef-duo"} {...others} />);
}

export default Component;

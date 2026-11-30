import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/m/mo2kx2bvk.css';
import '../../css/w/wgu767bhi.css';
import '../../css/l/lv_96n7oj.css';
import '../../css/u/u2r4mg7ue.css';
import '../../css/b/btiit-xxw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r1f1s9nql"/><path class="mo2kx2bvk"/><path class="wgu767bhi"/><path class="lv_96n7oj"/><path class="u2r4mg7ue"/><path class="btiit-xxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:school"} {...others} />);
}

export default Component;

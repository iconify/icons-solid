import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k_qkeab0h.css';
import '../../css/b/btiit-xxw.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/m/mo2kx2bvk.css';
import '../../css/w/wgu767bhi.css';
import '../../css/l/lv_96n7oj.css';
import '../../css/u/u2r4mg7ue.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k_qkeab0h"/><path class="btiit-xxw"/><path class="r1f1s9nql"/><path class="mo2kx2bvk"/><path class="wgu767bhi"/><path class="lv_96n7oj"/><path class="u2r4mg7ue"/><path class="btiit-xxw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:school-duotone"} {...others} />);
}

export default Component;

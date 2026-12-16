import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bii44ybvr.css';
import '../../css/u/ury76hbnu.css';
import '../../css/u/ulp_a-ipk.css';
import '../../css/r/r7re-ub8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="bii44ybvr"/><path class="ury76hbnu wm-shine"/><path class="ulp_a-ipk wm-k"/><path class="r7re-ub8b wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hand-coins"} {...others} />);
}

export default Component;

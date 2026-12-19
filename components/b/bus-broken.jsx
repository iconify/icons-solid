import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/juyrx-2ak.css';
import '../../css/s/s0znsre6f.css';
import '../../css/k/k2_lkubhc.css';
import '../../css/m/m-ghnpsnw.css';
import '../../css/x/x3bnw-b7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="juyrx-2ak"/><path class="s0znsre6f"/><path class="k2_lkubhc"/><path class="m-ghnpsnw"/><path class="x3bnw-b7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bus-broken"} {...others} />);
}

export default Component;

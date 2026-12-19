import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oqqvq4bly.css';
import '../../css/u/u1vdplz-o.css';
import '../../css/y/ynpisjo0p.css';
import '../../css/w/wk0_gmb_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oqqvq4bly"/><path class="u1vdplz-o"/><path class="ynpisjo0p"/><path class="wk0_gmb_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-search-broken"} {...others} />);
}

export default Component;

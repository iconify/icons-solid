import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n3g_7lbvk.css';
import '../../css/e/et_u-d8zo.css';
import '../../css/f/fu8ng_azs.css';
import '../../css/n/ny08qeb9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n3g_7lbvk"/><path class="et_u-d8zo"/><path class="fu8ng_azs"/><path class="ny08qeb9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-search-broken"} {...others} />);
}

export default Component;

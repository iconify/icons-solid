import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e6mftraja.css';
import '../../css/y/ypjjv5l9t.css';
import '../../css/y/y_77k3b_j.css';
import '../../css/n/nw9_60bka.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e6mftraja"/><path class="ypjjv5l9t"/><path class="y_77k3b_j"/><path class="nw9_60bka"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-slash-broken"} {...others} />);
}

export default Component;

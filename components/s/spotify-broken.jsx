import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vyo340bcr.css';
import '../../css/k/kzcwvr8ty.css';
import '../../css/t/t2kc1kb5q.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vyo340bcr"/><path class="kzcwvr8ty"/><path class="t2kc1kb5q"/><path class="uhylgybmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:spotify-broken"} {...others} />);
}

export default Component;

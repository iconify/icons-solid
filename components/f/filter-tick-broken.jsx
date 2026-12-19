import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gix5jsbvl.css';
import '../../css/m/mri6lwfqj.css';
import '../../css/r/redy32jsa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gix5jsbvl"/><path class="mri6lwfqj"/><path class="redy32jsa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-tick-broken"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9m0ztpsc.css';
import '../../css/g/gq1jjnbrf.css';
import '../../css/e/e-55ylbla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e9m0ztpsc"/><path class="gq1jjnbrf"/><path class="e-55ylbla"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:award-broken"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yc1kp2jug.css';
import '../../css/r/riuro9hsb.css';
import '../../css/u/us3sk-5dy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yc1kp2jug"/><path class="riuro9hsb"/><path class="us3sk-5dy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:transaction-minus-broken"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n1r_qwbhb.css';
import '../../css/i/ie5r39b5z.css';
import '../../css/f/fl0m9wbat.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n1r_qwbhb"/><path class="ie5r39b5z"/><path class="fl0m9wbat"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:medal-star-twotone"} {...others} />);
}

export default Component;

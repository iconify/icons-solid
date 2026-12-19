import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jv2fahbfp.css';
import '../../css/d/dpgjqcbcr.css';
import '../../css/t/twtcwdbwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jv2fahbfp"/><path class="dpgjqcbcr"/><path class="twtcwdbwm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copy-success-twotone"} {...others} />);
}

export default Component;

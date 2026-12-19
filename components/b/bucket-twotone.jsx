import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/isfaqbb9x.css';
import '../../css/x/xf--rr5kp.css';
import '../../css/r/rs4wxtbbh.css';
import '../../css/o/o7y6pmais.css';
import '../../css/s/sydenubxu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="isfaqbb9x"/><path class="xf--rr5kp"/><path class="rs4wxtbbh"/><path class="o7y6pmais"/><path class="sydenubxu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-twotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iuenogdrb.css';
import '../../css/n/n-two9b5v.css';
import '../../css/w/wn7jacbnq.css';
import '../../css/p/p4064rbbv.css';
import '../../css/j/jhx4wccmt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iuenogdrb"/><path class="n-two9b5v"/><path class="wn7jacbnq"/><path class="p4064rbbv"/><path class="jhx4wccmt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:black-hole"} {...others} />);
}

export default Component;

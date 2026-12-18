import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ij2j5639i.css';
import '../../css/o/o9p5r7b4c.css';
import '../../css/y/y6zqgypnh.css';
import '../../css/m/mtditlbed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ij2j5639i"/><path class="o9p5r7b4c"/><path class="y6zqgypnh"/><path class="mtditlbed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-remove-2"} {...others} />);
}

export default Component;

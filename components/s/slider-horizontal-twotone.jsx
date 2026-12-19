import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl4lbgjwr.css';
import '../../css/h/hyuj1bbex.css';
import '../../css/s/se5v57wwf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yl4lbgjwr"/><path class="hyuj1bbex"/><path class="se5v57wwf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-horizontal-twotone"} {...others} />);
}

export default Component;

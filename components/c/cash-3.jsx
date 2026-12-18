import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l6h89bb-l.css';
import '../../css/o/oudp3c_xv.css';
import '../../css/i/iuenogdrb.css';
import '../../css/d/d31fz3s-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l6h89bb-l"/><path class="oudp3c_xv"/><path class="iuenogdrb"/><path class="d31fz3s-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cash-3"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/njp-h8big.css';
import '../../css/u/u0xjm1b3d.css';
import '../../css/q/qzmwuqcmc.css';
import '../../css/i/ioqs53mtr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="njp-h8big"/><path class="u0xjm1b3d"/><path class="qzmwuqcmc"/><path class="ioqs53mtr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wifi-twotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kqa4nvb3l.css';
import '../../css/c/ca2d0ib_j.css';
import '../../css/i/ik6y5pbcr.css';
import '../../css/y/yz2ke49tj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kqa4nvb3l"/><path class="ca2d0ib_j"/></g><path class="ik6y5pbcr"/><path class="yz2ke49tj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:line-arrow-up-duotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hv94wbb5d.css';
import '../../css/o/ocp1bobua.css';
import '../../css/w/wx6bmbblq.css';
import '../../css/q/qh9z1-g-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hv94wbb5d"/><path class="ocp1bobua"/></g><path class="wx6bmbblq"/><path class="qh9z1-g-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-duotone"} {...others} />);
}

export default Component;

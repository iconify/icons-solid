import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mpcy1j63p.css';
import '../../css/f/fbmbopspu.css';
import '../../css/i/imgba4d4s.css';
import '../../css/q/q79u_lbov.css';
import '../../css/s/sm7qlsbcr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mpcy1j63p"/><path class="fbmbopspu"/></g><path class="imgba4d4s"/><path class="q79u_lbov"/><path class="sm7qlsbcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse-duotone"} {...others} />);
}

export default Component;

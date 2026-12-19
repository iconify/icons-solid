import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qy4lucbeq.css';
import '../../css/l/lbhn075ou.css';
import '../../css/y/y0h6ombdt.css';
import '../../css/m/m27icml-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qy4lucbeq"/><path class="lbhn075ou"/><path class="y0h6ombdt"/></g><path class="m27icml-b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-duotone"} {...others} />);
}

export default Component;

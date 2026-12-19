import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/m/mkt34odrg.css';
import '../../css/g/g511ud8vr.css';
import '../../css/n/njpl83b6f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vz3t3ybuh"/><path class="mkt34odrg"/></g><path class="g511ud8vr"/><path class="njpl83b6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-school-learning-duotone"} {...others} />);
}

export default Component;

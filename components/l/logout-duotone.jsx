import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/m9o1q6bzg.css';
import '../../css/i/ikmuwdbfh.css';
import '../../css/u/u6-m2sbky.css';
import '../../css/w/wcq1-2boe.css';
import '../../css/h/hw1tmeb6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="m9o1q6bzg"/><path class="ikmuwdbfh"/></g><path class="u6-m2sbky"/><path class="wcq1-2boe"/><path class="hw1tmeb6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:logout-duotone"} {...others} />);
}

export default Component;

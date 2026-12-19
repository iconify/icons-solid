import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fji7q0bid.css';
import '../../css/i/igyc6ebsr.css';
import '../../css/v/vn9ay3b_g.css';
import '../../css/h/h1owttvcg.css';
import '../../css/k/kina3rqhe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fji7q0bid"/><path class="igyc6ebsr"/></g><path class="vn9ay3b_g"/><path class="h1owttvcg"/><path class="kina3rqhe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-search-duotone"} {...others} />);
}

export default Component;

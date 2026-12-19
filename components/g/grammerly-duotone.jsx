import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/p1ayp0dht.css';
import '../../css/y/y0oq6pwrx.css';
import '../../css/i/iy4owebds.css';
import '../../css/h/hpar_0bwz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="p1ayp0dht"/><path class="y0oq6pwrx"/></g><path class="iy4owebds"/><path class="hpar_0bwz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grammerly-duotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mjfye7txq.css';
import '../../css/j/j8qco2b_h.css';
import '../../css/m/merumnicr.css';
import '../../css/f/fllc1pb8d.css';
import '../../css/w/wo9j0v3sf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="mjfye7txq wm-shadow"/><path class="j8qco2b_h wm-shadow"/><path class="merumnicr"/><path class="fllc1pb8d"/><path class="wo9j0v3sf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:clapperboard"} {...others} />);
}

export default Component;

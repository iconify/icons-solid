import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qrmtmtalq.css';
import '../../css/c/cpzw0zpaw.css';
import '../../css/g/gf09tub8j.css';
import '../../css/y/y0qlbub5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qrmtmtalq"/><path class="cpzw0zpaw"/></g><path class="gf09tub8j"/><path class="y0qlbub5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:velas-vlx-duotone"} {...others} />);
}

export default Component;

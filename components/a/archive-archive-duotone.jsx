import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f_lg2lbcd.css';
import '../../css/o/oypl8bpiz.css';
import '../../css/t/ty6qybc0i.css';
import '../../css/m/m3zvokbdv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f_lg2lbcd"/><path class="oypl8bpiz"/></g><path class="ty6qybc0i"/><path class="m3zvokbdv"/><path class="m3zvokbdv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-archive-duotone"} {...others} />);
}

export default Component;

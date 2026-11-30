import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w4z39rb-k.css';
import '../../css/x/x1cb4sb8r.css';
import '../../css/z/z7f10hs4z.css';
import '../../css/i/ibnn78fey.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w4z39rb-k"/><path class="x1cb4sb8r"/><path class="z7f10hs4z"/><path class="ibnn78fey"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bell-check"} {...others} />);
}

export default Component;

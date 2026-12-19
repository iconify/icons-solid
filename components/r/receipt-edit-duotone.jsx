import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/p9jz1oe-p.css';
import '../../css/e/e-p2-d6vn.css';
import '../../css/z/zwayafbdw.css';
import '../../css/n/nj_wbjbwu.css';
import '../../css/m/mx1spiggi.css';
import '../../css/e/e5ii37bnw.css';
import '../../css/o/ovspnytzv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="p9jz1oe-p"/><path class="e-p2-d6vn"/></g><path class="zwayafbdw"/><path class="nj_wbjbwu"/><path class="mx1spiggi"/><path class="e5ii37bnw"/><path class="ovspnytzv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-edit-duotone"} {...others} />);
}

export default Component;

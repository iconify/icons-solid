import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/e/ebb6o3aez.css';
import '../../css/s/sv4y53rze.css';
import '../../css/i/i7nj5vc9j.css';
import '../../css/l/l7h9qn2vt.css';
import '../../css/o/ogorc0b-k.css';
import '../../css/w/w_3vohbjd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="ebb6o3aez"/><path class="sv4y53rze"/><path class="i7nj5vc9j"/></g><path class="l7h9qn2vt"/><path class="ogorc0b-k"/><path class="w_3vohbjd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-duotone"} {...others} />);
}

export default Component;

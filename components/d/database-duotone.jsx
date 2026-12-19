import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/b/bzrge2b_b.css';
import '../../css/e/e_7-2bcjn.css';
import '../../css/m/mc85urbad.css';
import '../../css/w/wrma_5r5n.css';
import '../../css/g/gdqfbwbyv.css';
import '../../css/l/lrbpf9neb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="bzrge2b_b"/><path class="e_7-2bcjn"/><path class="mc85urbad"/></g><path class="wrma_5r5n"/><path class="gdqfbwbyv"/><path class="lrbpf9neb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:database-duotone"} {...others} />);
}

export default Component;

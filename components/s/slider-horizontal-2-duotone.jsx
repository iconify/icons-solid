import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/t79bdvuhb.css';
import '../../css/e/egqaq7b_b.css';
import '../../css/n/nk6c3imty.css';
import '../../css/g/gmxd00h1y.css';
import '../../css/x/xa6re8bsj.css';
import '../../css/k/k3i3ehbsk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="t79bdvuhb"/><path class="egqaq7b_b"/><path class="nk6c3imty"/></g><path class="gmxd00h1y"/><path class="xa6re8bsj"/><path class="k3i3ehbsk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-horizontal-2-duotone"} {...others} />);
}

export default Component;

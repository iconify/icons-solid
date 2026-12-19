import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/a/ad3d3bb7g.css';
import '../../css/u/un4sigipg.css';
import '../../css/c/cpl_3oohc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kgboqa7fa"/><path class="ad3d3bb7g"/></g><path class="un4sigipg"/><path class="cpl_3oohc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copyright-duotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lpj_4bbuk.css';
import '../../css/n/nvhnugq7s.css';
import '../../css/l/lx4g7fg-m.css';
import '../../css/l/lakow6blh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lpj_4bbuk"/><path class="nvhnugq7s"/></g><path class="lx4g7fg-m"/><path class="lakow6blh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-duotone"} {...others} />);
}

export default Component;

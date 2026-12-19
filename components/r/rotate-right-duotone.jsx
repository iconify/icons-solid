import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c221-se9n.css';
import '../../css/u/u5h4x0jln.css';
import '../../css/i/in7ce6bsz.css';
import '../../css/s/s5s0pblwc.css';
import '../../css/n/nhd-4gb_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c221-se9n"/><path class="u5h4x0jln"/></g><path class="in7ce6bsz"/><path class="s5s0pblwc"/><path class="nhd-4gb_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-right-duotone"} {...others} />);
}

export default Component;

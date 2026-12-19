import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rubjgdw4n.css';
import '../../css/y/yu-s_wjlz.css';
import '../../css/x/xdtx77bfb.css';
import '../../css/t/t5pu60zax.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rubjgdw4n"/><path class="yu-s_wjlz"/></g><path class="xdtx77bfb"/><path class="t5pu60zax"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:line-arrow-down-duotone"} {...others} />);
}

export default Component;

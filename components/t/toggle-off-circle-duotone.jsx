import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/us3khtbqg.css';
import '../../css/u/uc4czw1ll.css';
import '../../css/c/cdeij_qbt.css';
import '../../css/a/a8k_tvr3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="us3khtbqg"/><path class="uc4czw1ll"/></g><path class="cdeij_qbt"/><path class="a8k_tvr3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-off-circle-duotone"} {...others} />);
}

export default Component;

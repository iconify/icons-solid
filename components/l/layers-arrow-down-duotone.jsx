import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j34euc3hx.css';
import '../../css/i/iw7g_6bnz.css';
import '../../css/m/mganqen1a.css';
import '../../css/k/kxnaenbff.css';
import '../../css/i/i56zllbud.css';
import '../../css/y/ypxy5bb3f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j34euc3hx"/><path class="iw7g_6bnz"/><path class="mganqen1a"/><path class="kxnaenbff"/><path class="i56zllbud"/><path class="ypxy5bb3f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layers-arrow-down-duotone"} {...others} />);
}

export default Component;

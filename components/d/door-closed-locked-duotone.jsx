import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v6h0enxjz.css';
import '../../css/n/ntr6nk9rl.css';
import '../../css/n/nvzppsddz.css';
import '../../css/l/le70xybxq.css';
import '../../css/h/hj58pf7or.css';
import '../../css/w/w86mmpmor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v6h0enxjz"/><path class="ntr6nk9rl"/><path class="nvzppsddz"/><path class="le70xybxq"/><path class="hj58pf7or"/><path class="w86mmpmor"/><path class="ntr6nk9rl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-closed-locked-duotone"} {...others} />);
}

export default Component;

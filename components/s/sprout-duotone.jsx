import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/l/lxkmeq_gl.css';
import '../../css/k/ka2-w6b5h.css';
import '../../css/q/qik8460ao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="lxkmeq_gl"/><path class="ka2-w6b5h"/><path class="qik8460ao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sprout-duotone"} {...others} />);
}

export default Component;

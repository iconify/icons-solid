import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ludczvbpu.css';
import '../../css/m/mb5ikmpjq.css';
import '../../css/e/eupq0xbar.css';
import '../../css/l/lo_letbtd.css';
import '../../css/r/roz1ltbcx.css';
import '../../css/i/i3q6ff4if.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ludczvbpu"/><path class="mb5ikmpjq"/><path class="eupq0xbar"/><path class="lo_letbtd"/><path class="ludczvbpu"/><path class="roz1ltbcx"/><path class="i3q6ff4if"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:panda-duotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v__5rbcsb.css';
import '../../css/h/h7bcztycq.css';
import '../../css/l/l0v-b4kbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v__5rbcsb"/><path class="h7bcztycq"/><path class="v__5rbcsb"/><path class="l0v-b4kbr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:diamond-plus-duotone"} {...others} />);
}

export default Component;

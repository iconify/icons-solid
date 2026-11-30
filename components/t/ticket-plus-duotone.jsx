import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nl_ai7b3v.css';
import '../../css/x/x1_r36phd.css';
import '../../css/l/l517yxbln.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nl_ai7b3v"/><path class="nl_ai7b3v"/><path class="x1_r36phd"/><path class="l517yxbln"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ticket-plus-duotone"} {...others} />);
}

export default Component;

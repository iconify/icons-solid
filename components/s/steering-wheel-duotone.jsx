import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q_if-1t2b.css';
import '../../css/x/xu_r_gb1i.css';
import '../../css/n/nbqssjb9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="q_if-1t2b"/><path class="xu_r_gb1i"/><path class="nbqssjb9c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:steering-wheel-duotone"} {...others} />);
}

export default Component;

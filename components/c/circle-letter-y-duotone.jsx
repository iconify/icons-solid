import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/o/o0c_axb_w.css';
import '../../css/v/v0y09obth.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="o0c_axb_w"/><path class="v0y09obth"/><path class="n1xnc4fyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-letter-y-duotone"} {...others} />);
}

export default Component;

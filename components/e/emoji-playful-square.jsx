import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/c/cq9mz-bks.css';
import '../../css/r/rnicqnb-z.css';
import '../../css/q/q2736-bcn.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="cq9mz-bks"/><path class="rnicqnb-z"/><path class="q2736-bcn"/><path class="q7j0vmh9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-playful-square"} {...others} />);
}

export default Component;

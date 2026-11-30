import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/w/wsctirbvr.css';
import '../../css/u/u8rsxm5qj.css';
import '../../css/j/j0cg7en4i.css';
import '../../css/w/wxlqdsqpp.css';
import '../../css/c/cw8x-tbuj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="wsctirbvr"/><path class="u8rsxm5qj"/><path class="j0cg7en4i"/><path class="wxlqdsqpp"/><path class="cw8x-tbuj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:share-nodes-duotone"} {...others} />);
}

export default Component;

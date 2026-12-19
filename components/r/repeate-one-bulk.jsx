import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g8bhmkb6p.css';
import '../../css/u/u_m1a9btp.css';
import '../../css/b/b4opcoitq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g8bhmkb6p"/><path class="u_m1a9btp"/><path class="b4opcoitq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeate-one-bulk"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/haq1j0b5g.css';
import '../../css/c/cduyxcb0r.css';
import '../../css/b/b4opcoitq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="haq1j0b5g"/><path class="cduyxcb0r"/><path class="b4opcoitq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeate-one-outline"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u2ytl-brp.css';
import '../../css/n/n1wbn8b-q.css';
import '../../css/e/emmf3u0hb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u2ytl-brp"/><path class="n1wbn8b-q"/><path class="emmf3u0hb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-text-2-bulk"} {...others} />);
}

export default Component;

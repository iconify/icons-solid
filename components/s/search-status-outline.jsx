import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h8b-kxbfw.css';
import '../../css/f/fid5xwjrj.css';
import '../../css/b/b1p2-5z1c.css';
import '../../css/q/qd1bvo_9m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h8b-kxbfw"/><path class="fid5xwjrj"/><path class="b1p2-5z1c"/><path class="qd1bvo_9m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-status-outline"} {...others} />);
}

export default Component;

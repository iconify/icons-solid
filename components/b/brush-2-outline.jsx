import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xpryjabmk.css';
import '../../css/x/xl5pissig.css';
import '../../css/i/i3f1bqb8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xpryjabmk"/><path class="xl5pissig"/><path class="i3f1bqb8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-2-outline"} {...others} />);
}

export default Component;

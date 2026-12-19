import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yr1q2-bpm.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/e/end9zsdfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yr1q2-bpm"/><path class="ap2ilbblh"/><path class="end9zsdfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vibe-vibe-bulk"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gluei1u6z.css';
import '../../css/p/px_pli03q.css';
import '../../css/v/viyw8nugx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gluei1u6z wm-k"/><path class="px_pli03q wm-a"/><path class="viyw8nugx wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:fishing-rod-gloss"} {...others} />);
}

export default Component;

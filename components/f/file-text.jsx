import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/m/mzn45ebll.css';
import '../../css/y/ydv3ktn9w.css';
import '../../css/i/i6j_9ebez.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="mzn45ebll"/><path class="ydv3ktn9w"/><path class="i6j_9ebez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:file-text"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rz4hnef2i.css';
import '../../css/q/qcu6sccni.css';
import '../../css/b/bsr8fls5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rz4hnef2i"/><path class="qcu6sccni"/><path class="bsr8fls5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sort-outline"} {...others} />);
}

export default Component;

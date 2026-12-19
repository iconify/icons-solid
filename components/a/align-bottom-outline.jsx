import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/px1wwx97x.css';
import '../../css/b/brc2og-ws.css';
import '../../css/h/hzzdobckl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="px1wwx97x"/><path class="brc2og-ws"/><path class="hzzdobckl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-bottom-outline"} {...others} />);
}

export default Component;

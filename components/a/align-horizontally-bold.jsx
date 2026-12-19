import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yxbdsi_9z.css';
import '../../css/b/bobi7ib4b.css';
import '../../css/a/acub_6b8i.css';
import '../../css/p/p9_e3gb_o.css';
import '../../css/r/r1gz84bim.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yxbdsi_9z"/><path class="bobi7ib4b"/><path class="acub_6b8i"/><path class="p9_e3gb_o"/><path class="r1gz84bim"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-horizontally-bold"} {...others} />);
}

export default Component;

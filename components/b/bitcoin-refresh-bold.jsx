import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p3iumdb2f.css';
import '../../css/u/u1ddvoghd.css';
import '../../css/o/on_-lpbrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="p3iumdb2f"/><path class="u1ddvoghd"/><path class="on_-lpbrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-refresh-bold"} {...others} />);
}

export default Component;

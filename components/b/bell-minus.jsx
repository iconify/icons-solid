import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qnls-0b9x.css';
import '../../css/x/x1cb4sb8r.css';
import '../../css/z/z7f10hs4z.css';
import '../../css/x/xwvlfs1oj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="qnls-0b9x"/><path class="x1cb4sb8r"/><path class="z7f10hs4z"/><path class="xwvlfs1oj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bell-minus"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pfwj268tj.css';
import '../../css/x/x1cb4sb8r.css';
import '../../css/z/z7f10hs4z.css';
import '../../css/x/xfax77b6d.css';
import '../../css/w/wj6db0mwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pfwj268tj"/><path class="x1cb4sb8r"/><path class="z7f10hs4z"/><path class="xfax77b6d"/><path class="wj6db0mwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bell-ring"} {...others} />);
}

export default Component;

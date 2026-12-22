import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e7xo8gndz.css';
import '../../css/w/w69cgzbgs.css';
import '../../css/s/s00eubbgr.css';
import '../../css/z/zptv1-b7g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="e7xo8gndz"/><path class="w69cgzbgs"/><path class="s00eubbgr"/><path class="zptv1-b7g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:users"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pq8jq1bvr.css';
import '../../css/d/dc5wpccoq.css';
import '../../css/p/pjqa07bbp.css';
import '../../css/s/skqzgzjwd.css';
import '../../css/z/z59j-ib0g.css';
import '../../css/w/w_xkojbnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pq8jq1bvr"/><path class="dc5wpccoq wm-shine"/><path class="pjqa07bbp wm-k"/><path class="skqzgzjwd wm-a"/><path class="wm-s z59j-ib0g"/><path class="w_xkojbnp wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:toggle-right"} {...others} />);
}

export default Component;

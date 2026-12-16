import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/niii5kq6o.css';
import '../../css/e/enittpbln.css';
import '../../css/d/d3lngsteb.css';
import '../../css/i/inz9okbjj.css';
import '../../css/a/atk5ke64w.css';
import '../../css/b/bw-sktciu.css';
import '../../css/t/tf93o5z7r.css';
import '../../css/q/qse-3xbcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="niii5kq6o"/><path class="enittpbln"/><path class="d3lngsteb wm-shine"/><path class="inz9okbjj wm-k"/><path class="atk5ke64w wm-a"/><path class="bw-sktciu"/><path class="tf93o5z7r"/><path class="qse-3xbcd wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:life-buoy"} {...others} />);
}

export default Component;

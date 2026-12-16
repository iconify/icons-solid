import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/b9hx71bwe.css';
import '../../css/j/jfgulvb9q.css';
import '../../css/g/g_4pykb_t.css';
import '../../css/g/gzwijwbmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="b9hx71bwe"/><path class="jfgulvb9q wm-shine"/><path class="g_4pykb_t wm-k"/><path class="gzwijwbmv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:layout-panel-left"} {...others} />);
}

export default Component;

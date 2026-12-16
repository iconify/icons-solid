import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yuw009bdb.css';
import '../../css/d/d_lzo_71p.css';
import '../../css/d/ds7g6ubqe.css';
import '../../css/s/s687eqgxs.css';
import '../../css/a/ad_dokbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="yuw009bdb"/><path class="d_lzo_71p wm-k"/><path class="ds7g6ubqe wm-a"/><path class="s687eqgxs"/><path class="ad_dokbpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:screwdriver"} {...others} />);
}

export default Component;

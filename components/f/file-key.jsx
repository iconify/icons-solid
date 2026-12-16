import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/co60uzb7t.css';
import '../../css/y/yvcpq5_xr.css';
import '../../css/y/y4twfebvz.css';
import '../../css/q/qc2vc9rsq.css';
import '../../css/x/xvkq802fh.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="co60uzb7t"/><path class="yvcpq5_xr"/><path class="wm-shine y4twfebvz"/><path class="qc2vc9rsq wm-k"/><path class="wm-a xvkq802fh"/><path class="e78k15v9f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-key"} {...others} />);
}

export default Component;

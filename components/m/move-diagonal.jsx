import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k7bap9sjs.css';
import '../../css/d/dmcxpw80g.css';
import '../../css/y/ygp-2ybmo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="k7bap9sjs wm-k"/><path class="dmcxpw80g wm-a"/><path class="wm-deco ygp-2ybmo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:move-diagonal"} {...others} />);
}

export default Component;

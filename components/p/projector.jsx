import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bknvfvbng.css';
import '../../css/q/qmjmvubhz.css';
import '../../css/u/uy0kjse2x.css';
import '../../css/q/qqnzrbber.css';
import '../../css/l/lgaambljx.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="bknvfvbng"/><path class="qmjmvubhz"/><path class="uy0kjse2x wm-shine"/><path class="qqnzrbber wm-k"/><path class="lgaambljx wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:projector"} {...others} />);
}

export default Component;

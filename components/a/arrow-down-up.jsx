import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e2gpg7l3j.css';
import '../../css/n/nvaus_bfa.css';
import '../../css/m/mikviwbjm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="e2gpg7l3j wm-k"/><path class="nvaus_bfa wm-a"/><path class="mikviwbjm wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:arrow-down-up"} {...others} />);
}

export default Component;

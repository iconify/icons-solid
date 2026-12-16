import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/aejho9bub.css';
import '../../css/v/vawqzf_wy.css';
import '../../css/b/bim4qz2nc.css';
import '../../css/c/c4x43qmlb.css';
import '../../css/x/xmcmr491p.css';
import '../../css/z/zg6vyjqpm.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="aejho9bub"/><path class="vawqzf_wy"/><path class="bim4qz2nc wm-shine"/><path class="c4x43qmlb wm-k"/><path class="wm-a xmcmr491p"/><path class="wm-s zg6vyjqpm"/><path class="i49wp7b0m wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-monster"} {...others} />);
}

export default Component;

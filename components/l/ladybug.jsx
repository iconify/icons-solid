import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/ksl0jbbcr.css';
import '../../css/e/ekgamib-y.css';
import '../../css/a/ahuwk2bpi.css';
import '../../css/k/kjc1fmbmb.css';
import '../../css/w/wo89xnbgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ksl0jbbcr"/><path class="ekgamib-y wm-shine"/><path class="ahuwk2bpi wm-k"/><path class="kjc1fmbmb wm-a"/><path class="wm-deco wo89xnbgv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:ladybug"} {...others} />);
}

export default Component;

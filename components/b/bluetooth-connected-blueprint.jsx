import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tx25_0bfo.css';
import '../../css/l/llno-_b1f.css';
import '../../css/a/aqlnp6kvb.css';
import '../../css/m/mwcb5wb9h.css';
import '../../css/w/w_-k9nbyc.css';
import '../../css/s/saxk-lbfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="tx25_0bfo wm-deco"/><path class="llno-_b1f wm-deco"/><path class="aqlnp6kvb wm-deco"/><path class="mwcb5wb9h wm-k"/><path class="w_-k9nbyc wm-a"/><path class="saxk-lbfy wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bluetooth-connected-blueprint"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pegeopb8h.css';
import '../../css/n/nx0piwbyb.css';
import '../../css/b/bnwz9kb0r.css';
import '../../css/j/jqn75p9cp.css';
import '../../css/k/kx198v9vc.css';
import '../../css/h/h_szh57ra.css';
import '../../css/i/i4b9s7rck.css';
import '../../css/i/iffo93n5m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pegeopb8h"/><path class="nx0piwbyb"/><path class="bnwz9kb0r wm-shine"/><path class="jqn75p9cp wm-k"/><path class="kx198v9vc wm-a"/><path class="h_szh57ra"/><path class="i4b9s7rck"/><path class="iffo93n5m wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:shopping-cart"} {...others} />);
}

export default Component;

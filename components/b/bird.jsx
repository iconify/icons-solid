import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zg6ektbku.css';
import '../../css/k/k_ljecc3t.css';
import '../../css/h/h1z3n86qp.css';
import '../../css/e/egwnd1b0k.css';
import '../../css/b/b572__8fz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="zg6ektbku"/><path class="k_ljecc3t wm-shine"/><path class="h1z3n86qp wm-k"/><path class="egwnd1b0k wm-a"/><path class="b572__8fz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bird"} {...others} />);
}

export default Component;

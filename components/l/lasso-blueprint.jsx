import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/d/du7yqobhc.css';
import '../../css/q/qkubsrbgq.css';
import '../../css/j/jus5sgc3w.css';
import '../../css/b/bmgn6db5t.css';
import '../../css/y/yd-cpybts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="du7yqobhc wm-deco"/><path class="qkubsrbgq wm-k"/><path class="jus5sgc3w wm-k"/><path class="bmgn6db5t wm-k"/><path class="wm-a yd-cpybts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lasso-blueprint"} {...others} />);
}

export default Component;

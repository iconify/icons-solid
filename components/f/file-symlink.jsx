import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cs9h02b6w.css';
import '../../css/r/rm26clbar.css';
import '../../css/o/os-0dpb7t.css';
import '../../css/k/kvsl8oe-p.css';
import '../../css/j/jk32g6b_a.css';
import '../../css/r/redxguteq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="cs9h02b6w wm-k"/><path class="rm26clbar wm-deco"/><path class="os-0dpb7t wm-k"/><path class="kvsl8oe-p wm-k"/><path class="jk32g6b_a wm-shadow"/><path class="redxguteq wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:file-symlink"} {...others} />);
}

export default Component;

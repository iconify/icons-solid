import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/d/dg9qt4b9n.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/q/q4th5nuxm.css';
import '../../css/o/o0-c0mj7a.css';
import '../../css/z/zfbf1ac8r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="dg9qt4b9n wm-deco"/><path class="cf3uzcrzx wm-deco"/><path class="q4th5nuxm wm-k"/><path class="o0-c0mj7a wm-a"/><path class="wm-k zfbf1ac8r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tablet-smartphone-blueprint"} {...others} />);
}

export default Component;

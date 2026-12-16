import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/l0awk21op.css';
import '../../css/p/pq--5ca5r.css';
import '../../css/n/nge5cfbll.css';
import '../../css/c/ct534-z2e.css';
import '../../css/s/sfrd_o-7z.css';
import '../../css/i/ifjhuiblz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="l0awk21op wm-deco"/><path class="pq--5ca5r wm-deco"/><path class="nge5cfbll wm-deco"/><path class="ct534-z2e wm-k"/><path class="sfrd_o-7z wm-a"/><path class="ifjhuiblz wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sliders-horizontal-blueprint"} {...others} />);
}

export default Component;

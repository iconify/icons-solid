import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/o/ocwr_sv7p.css';
import '../../css/t/ttn8-4ijq.css';
import '../../css/x/xupe0ib4r.css';
import '../../css/j/je3xw18ac.css';
import '../../css/v/v-dzpkwlt.css';
import '../../css/k/kuszm8b6g.css';
import '../../css/s/smt32vbjp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="ocwr_sv7p wm-deco"/><path class="ttn8-4ijq wm-deco"/><path class="wm-deco xupe0ib4r"/><path class="je3xw18ac wm-k"/><path class="v-dzpkwlt wm-a"/><path class="kuszm8b6g wm-s"/><path class="smt32vbjp wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:package-search-blueprint"} {...others} />);
}

export default Component;

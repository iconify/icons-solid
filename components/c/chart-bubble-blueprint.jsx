import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/bm91pacza.css';
import '../../css/n/nz6_-8zoj.css';
import '../../css/b/bxjv56brc.css';
import '../../css/z/zuk1gyb6g.css';
import '../../css/l/lrg-fdc4r.css';
import '../../css/u/uqhmd6bht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="bm91pacza wm-deco"/><path class="nz6_-8zoj wm-deco"/><path class="bxjv56brc wm-deco"/><path class="wm-k zuk1gyb6g"/><path class="lrg-fdc4r wm-a"/><path class="uqhmd6bht wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chart-bubble-blueprint"} {...others} />);
}

export default Component;

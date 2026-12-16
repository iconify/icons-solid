import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bi-ybubfv.css';
import '../../css/d/dm7bcgdms.css';
import '../../css/d/d1nvlkbrj.css';
import '../../css/l/ltdnxdbjy.css';
import '../../css/g/gpyrbrb_m.css';
import '../../css/z/z31jcybrk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="bi-ybubfv"/><path class="dm7bcgdms wm-shine"/><path class="d1nvlkbrj wm-k"/><path class="ltdnxdbjy wm-a"/><path class="gpyrbrb_m wm-s"/><path class="wm-deco z31jcybrk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:package-search"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/k1s83clyc.css';
import '../../css/f/f22o3bcfn.css';
import '../../css/a/aqz-zgbtu.css';
import '../../css/o/of8s9zbnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="k1s83clyc wm-deco"/><path class="f22o3bcfn wm-deco"/><circle class="aqz-zgbtu wm-k"/><path class="of8s9zbnk wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-walking-blueprint"} {...others} />);
}

export default Component;

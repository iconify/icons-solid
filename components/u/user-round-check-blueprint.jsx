import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/o/oplw-zbbf.css';
import '../../css/y/yra5g_n6o.css';
import '../../css/l/l3uhytb6s.css';
import '../../css/x/x06rtip5i.css';
import '../../css/l/lhfp2ccjt.css';
import '../../css/e/ecxhesbwt.css';
import '../../css/c/cwsmuz0zi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="oplw-zbbf wm-deco"/><path class="wm-deco yra5g_n6o"/><path class="l3uhytb6s wm-deco"/><path class="wm-k x06rtip5i"/><path class="lhfp2ccjt wm-s"/><path class="ecxhesbwt wm-k"/><path class="cwsmuz0zi wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:user-round-check-blueprint"} {...others} />);
}

export default Component;

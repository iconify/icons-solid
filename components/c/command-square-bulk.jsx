import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/u/upzbr4_pm.css';
import '../../css/e/eeubm9b9s.css';
import '../../css/c/c19eihb0e.css';
import '../../css/p/pngo0zb5n.css';
import '../../css/a/aqk9q9b6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="upzbr4_pm"/><path class="eeubm9b9s"/><path class="c19eihb0e"/><path class="pngo0zb5n"/><path class="aqk9q9b6p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:command-square-bulk"} {...others} />);
}

export default Component;

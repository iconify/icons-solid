import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lviulcq7m.css';
import '../../css/n/nftg3gz-l.css';
import '../../css/o/oo9wu8fjp.css';
import '../../css/l/l0h3zhbha.css';
import '../../css/d/d1v8ofo0z.css';
import '../../css/k/k03d6rb9z.css';
import '../../css/d/dpqn51btt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lviulcq7m"/><path class="nftg3gz-l"/><path class="oo9wu8fjp"/><path class="l0h3zhbha"/><path class="d1v8ofo0z"/><path class="k03d6rb9z"/><path class="dpqn51btt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-lock-outline"} {...others} />);
}

export default Component;

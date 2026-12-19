import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lviulcq7m.css';
import '../../css/n/nftg3gz-l.css';
import '../../css/o/oo9wu8fjp.css';
import '../../css/l/l0h3zhbha.css';
import '../../css/d/d1v8ofo0z.css';
import '../../css/i/i_ora9_or.css';
import '../../css/p/p1_birbua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lviulcq7m"/><path class="nftg3gz-l"/><path class="oo9wu8fjp"/><path class="l0h3zhbha"/><path class="d1v8ofo0z"/><path class="i_ora9_or"/><path class="p1_birbua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-edit-outline"} {...others} />);
}

export default Component;

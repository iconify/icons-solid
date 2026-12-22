import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pnnac-b3s.css';
import '../../css/k/k_6dcrbdi.css';
import '../../css/m/mujd5qb6h.css';
import '../../css/v/v3_7vcbms.css';
import '../../css/c/ckrncjf4t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="pnnac-b3s"/><path class="k_6dcrbdi"/><path class="mujd5qb6h"/><path class="v3_7vcbms"/><path class="ckrncjf4t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:screen-share"} {...others} />);
}

export default Component;

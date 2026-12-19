import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pham-qb-v.css';
import '../../css/l/l28dm7ble.css';
import '../../css/z/zws306-qe.css';
import '../../css/v/v026g4akn.css';
import '../../css/l/lflh_bb2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pham-qb-v"/><path class="l28dm7ble"/><path class="zws306-qe"/><path class="v026g4akn"/><path class="lflh_bb2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-outline"} {...others} />);
}

export default Component;

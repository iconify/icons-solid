import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mbn1q90il.css';
import '../../css/r/rvs85tbwy.css';
import '../../css/m/m56ozq12f.css';
import '../../css/g/g5g8-36hl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mbn1q90il"/><path class="rvs85tbwy"/><path class="m56ozq12f"/><path class="g5g8-36hl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:house-2-bulk"} {...others} />);
}

export default Component;

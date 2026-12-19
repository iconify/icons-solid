import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ur8eqnrlv.css';
import '../../css/s/sc413xb2r.css';
import '../../css/m/m76oyylwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ur8eqnrlv"/><path class="sc413xb2r"/><path class="m76oyylwm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-sqaure-2-bulk"} {...others} />);
}

export default Component;

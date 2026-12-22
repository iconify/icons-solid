import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k451ysbsp.css';
import '../../css/v/vkpvhrbcb.css';
import '../../css/m/m8yxxybbl.css';
import '../../css/r/r_um2abal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="k451ysbsp"/><path class="vkpvhrbcb"/><path class="m8yxxybbl"/><path class="r_um2abal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cake"} {...others} />);
}

export default Component;

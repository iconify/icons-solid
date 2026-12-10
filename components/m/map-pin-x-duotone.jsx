import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dsclmdb4v.css';
import '../../css/z/z_4uhobqi.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="dsclmdb4v"/><path class="z_4uhobqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:map-pin-x-duotone"} {...others} />);
}

export default Component;

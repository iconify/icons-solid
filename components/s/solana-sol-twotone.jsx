import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/g/gy9uc8bmc.css';
import '../../css/v/v1xnorboh.css';
import '../../css/e/e0u20ybde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="gy9uc8bmc"/><path class="v1xnorboh"/><path class="e0u20ybde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:solana-sol-twotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gy9uc8bmc.css';
import '../../css/r/r9q0cdb2z.css';
import '../../css/e/e0u20ybde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gy9uc8bmc"/><path class="r9q0cdb2z"/><path class="e0u20ybde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:solana-sol-bold"} {...others} />);
}

export default Component;

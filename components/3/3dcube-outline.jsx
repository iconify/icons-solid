import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m023dnbyw.css';
import '../../css/k/kof2cac4b.css';
import '../../css/u/uqcne-bnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m023dnbyw"/><path class="kof2cac4b"/><path class="uqcne-bnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3dcube-outline"} {...others} />);
}

export default Component;

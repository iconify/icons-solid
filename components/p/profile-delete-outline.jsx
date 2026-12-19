import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nxrnc-6zt.css';
import '../../css/y/ytwtchbnm.css';
import '../../css/e/ejy1v41ja.css';
import '../../css/n/ntcv6zbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nxrnc-6zt"/><path class="ytwtchbnm"/><path class="ejy1v41ja"/><path class="ntcv6zbjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-delete-outline"} {...others} />);
}

export default Component;

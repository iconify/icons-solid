import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y8kh69bdf.css';
import '../../css/p/p64wffhvd.css';
import '../../css/v/vmcamzbxc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="y8kh69bdf"/><path class="p64wffhvd"/><path class="vmcamzbxc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-2-bulk"} {...others} />);
}

export default Component;

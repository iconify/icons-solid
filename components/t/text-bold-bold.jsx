import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k3tngdcnq.css';
import '../../css/w/wcr4x6epd.css';
import '../../css/q/qvqjp9saq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k3tngdcnq"/><path class="wcr4x6epd"/><path class="qvqjp9saq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-bold-bold"} {...others} />);
}

export default Component;

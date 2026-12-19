import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/ki1t7xe3p.css';
import '../../css/x/xms7q3bqx.css';
import '../../css/g/g9j5pdbdm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ki1t7xe3p"/><path class="xms7q3bqx"/><path class="g9j5pdbdm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-bulk"} {...others} />);
}

export default Component;

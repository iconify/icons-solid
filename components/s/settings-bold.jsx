import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/asxa1kb_x.css';
import '../../css/n/nxdw5zbyo.css';
import '../../css/s/s2cxdbbzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="asxa1kb_x"/><path class="nxdw5zbyo"/><path class="s2cxdbbzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:settings-bold"} {...others} />);
}

export default Component;

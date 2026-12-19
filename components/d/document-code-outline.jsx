import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kwpyttb9p.css';
import '../../css/w/wdl-ttwhv.css';
import '../../css/q/qqytfkbju.css';
import '../../css/n/n-_1c1v5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kwpyttb9p"/><path class="wdl-ttwhv"/><path class="qqytfkbju"/><path class="n-_1c1v5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-code-outline"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pzmt7vbsi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oeo_9mbue.css';
import '../../css/m/m5ldgh93o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pzmt7vbsi secondary"/><g class="dt0cm9dhy primary"><path class="oeo_9mbue"/><path class="m5ldgh93o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:stability-ai-duo"} {...others} />);
}

export default Component;

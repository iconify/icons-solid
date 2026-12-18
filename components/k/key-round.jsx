import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b0aec2biu.css';
import '../../css/v/vxbd72-3l.css';
import '../../css/t/t5vnn-btz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="b0aec2biu"/><path class="vxbd72-3l"/><path class="t5vnn-btz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:key-round"} {...others} />);
}

export default Component;

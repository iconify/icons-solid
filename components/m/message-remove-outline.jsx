import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z1trlfhuz.css';
import '../../css/k/kp4utdbou.css';
import '../../css/i/i35o2sdfu.css';
import '../../css/g/gl3742smm.css';
import '../../css/l/ljtrztbdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z1trlfhuz"/><path class="kp4utdbou"/><path class="i35o2sdfu"/><path class="gl3742smm"/><path class="ljtrztbdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-remove-outline"} {...others} />);
}

export default Component;

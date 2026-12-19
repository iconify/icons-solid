import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z1trlfhuz.css';
import '../../css/k/kp4utdbou.css';
import '../../css/u/u8rgk3_wq.css';
import '../../css/g/gjwt0nb8w.css';
import '../../css/l/ljtrztbdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z1trlfhuz"/><path class="kp4utdbou"/><path class="u8rgk3_wq"/><path class="gjwt0nb8w"/><path class="ljtrztbdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-add-outline"} {...others} />);
}

export default Component;

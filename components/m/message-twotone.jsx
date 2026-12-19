import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dsgiclbbz.css';
import '../../css/o/od4ec7bnk.css';
import '../../css/p/p6zcjbcxg.css';
import '../../css/f/f7ptcb-yc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dsgiclbbz"/><path class="od4ec7bnk"/><path class="p6zcjbcxg"/><path class="f7ptcb-yc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-twotone"} {...others} />);
}

export default Component;

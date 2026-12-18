import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjdp8lplp.css';
import '../../css/b/bogdjh21k.css';
import '../../css/z/zso__8x9g.css';
import '../../css/w/wf6tkabaf.css';
import '../../css/v/vkujtwbge.css';
import '../../css/e/eri3ifwmn.css';
import '../../css/g/gyt9v7b_a.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qjdp8lplp"/><path class="bogdjh21k"/><path class="zso__8x9g"/><path class="wf6tkabaf"/><path class="vkujtwbge"/><path class="eri3ifwmn"/><path class="gyt9v7b_a"/><path class="rytnqh4-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:equalizer-ai"} {...others} />);
}

export default Component;

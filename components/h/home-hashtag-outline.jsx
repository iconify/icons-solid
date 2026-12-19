import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sn-vsbczf.css';
import '../../css/r/ri-4zwbya.css';
import '../../css/h/hldyijfof.css';
import '../../css/v/vo16p1qms.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sn-vsbczf"/><path class="ri-4zwbya"/><path class="hldyijfof"/><path class="vo16p1qms"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-hashtag-outline"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/sem81uqcm.css';
import '../../css/c/c2582mgtt.css';
import '../../css/q/qlkza73zg.css';
import '../../css/s/syng1fjgc.css';
import '../../css/x/xw3-0b8ny.css';
import '../../css/z/z9_66bcwj.css';
import '../../css/b/bl-qxzb3u.css';
import '../../css/x/x8vxk3bvb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="sem81uqcm wm-shadow"/><path class="c2582mgtt wm-s"/><path class="qlkza73zg wm-shadow"/><path class="syng1fjgc"/><path class="xw3-0b8ny"/><path class="wm-s z9_66bcwj"/><path class="bl-qxzb3u wm-s"/><path class="wm-s x8vxk3bvb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:reindeer"} {...others} />);
}

export default Component;

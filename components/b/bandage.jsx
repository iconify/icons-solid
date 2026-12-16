import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yd_grxk2v.css';
import '../../css/w/w6thfvbcy.css';
import '../../css/i/i2ux17led.css';
import '../../css/h/hji2tgb1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="yd_grxk2v"/><path class="w6thfvbcy wm-shine"/><path class="i2ux17led wm-k"/><path class="hji2tgb1x wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bandage"} {...others} />);
}

export default Component;

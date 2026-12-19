import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw2wdncae.css';
import '../../css/f/folj66qqs.css';
import '../../css/r/r31jytimd.css';
import '../../css/z/zhyx8y8kt.css';
import '../../css/h/hk38iib1c.css';
import '../../css/t/t36nv0b7p.css';
import '../../css/y/yyhbytbjr.css';
import '../../css/r/r0w03iy2f.css';
import '../../css/l/ljad-6hjd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yw2wdncae"/><path class="folj66qqs"/><path class="r31jytimd"/><path class="zhyx8y8kt"/><path class="hk38iib1c"/><path class="t36nv0b7p"/><path class="yyhbytbjr"/><path class="r0w03iy2f"/><path class="ljad-6hjd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cake-broken"} {...others} />);
}

export default Component;

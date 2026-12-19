import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nuw5eek0r.css';
import '../../css/z/zcup-3pfm.css';
import '../../css/h/hoei7ybaw.css';
import '../../css/d/dcofe3xjp.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nuw5eek0r"/><path class="zcup-3pfm"/><path class="hoei7ybaw"/><path class="dcofe3xjp"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-slash"} {...others} />);
}

export default Component;

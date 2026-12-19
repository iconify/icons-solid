import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lzgd4ck7u.css';
import '../../css/i/i8qv5acvc.css';
import '../../css/v/vg0q3gbwl.css';
import '../../css/y/yg8iqfbjv.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lzgd4ck7u"/><path class="i8qv5acvc"/><path class="vg0q3gbwl"/><path class="yg8iqfbjv"/><path class="z-tmt_byv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-down-circle-broken"} {...others} />);
}

export default Component;

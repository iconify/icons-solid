import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o59qh1b3j.css';
import '../../css/y/yp86rinqc.css';
import '../../css/m/m74n0xbyh.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/d/dd69y0k9u.css';
import '../../css/m/moyxkuoaa.css';
import '../../css/e/e24bzcbcs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o59qh1b3j"/><path class="yp86rinqc"/><path class="m74n0xbyh"/><g class="n52mgrb1s"><path class="dd69y0k9u"/><path class="moyxkuoaa"/><path class="e24bzcbcs"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rocket-twotone"} {...others} />);
}

export default Component;

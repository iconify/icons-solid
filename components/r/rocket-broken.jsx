import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yht9xyg4o.css';
import '../../css/y/yp86rinqc.css';
import '../../css/m/m74n0xbyh.css';
import '../../css/d/dd69y0k9u.css';
import '../../css/m/moyxkuoaa.css';
import '../../css/e/e24bzcbcs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path pathLength="100" class="yht9xyg4o"/><path class="yp86rinqc"/><path class="m74n0xbyh"/><path class="dd69y0k9u"/><path class="moyxkuoaa"/><path class="e24bzcbcs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rocket-broken"} {...others} />);
}

export default Component;

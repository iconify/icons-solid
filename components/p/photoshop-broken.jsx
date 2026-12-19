import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xucbutgcp.css';
import '../../css/r/rsdprm9bv.css';
import '../../css/m/m5izxujgs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xucbutgcp"/><path class="rsdprm9bv"/><path class="m5izxujgs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:photoshop-broken"} {...others} />);
}

export default Component;

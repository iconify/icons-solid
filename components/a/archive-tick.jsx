import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f_lg2lbcd.css';
import '../../css/x/xfgdljd8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f_lg2lbcd"/><path class="xfgdljd8u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-tick"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/axey__5gv.css';
import '../../css/f/f_lg2lbcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="axey__5gv"/><path class="f_lg2lbcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-minus-twotone"} {...others} />);
}

export default Component;

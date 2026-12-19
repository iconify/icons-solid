import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hshlzvbpv.css';
import '../../css/d/dvm8o7vlr.css';
import '../../css/z/zopyfyb0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hshlzvbpv"/><path class="dvm8o7vlr"/><path class="zopyfyb0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-change-bold"} {...others} />);
}

export default Component;

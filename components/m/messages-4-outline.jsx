import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u77zkhhyo.css';
import '../../css/f/f1ps6b2ql.css';
import '../../css/f/fuzlvxu_s.css';
import '../../css/d/d_i65h2zx.css';
import '../../css/u/uq824634h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u77zkhhyo"/><path class="f1ps6b2ql"/><path class="fuzlvxu_s"/><path class="d_i65h2zx"/><path class="uq824634h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-4-outline"} {...others} />);
}

export default Component;

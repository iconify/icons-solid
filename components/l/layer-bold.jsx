import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mfkbj3byg.css';
import '../../css/g/gr2zdlwph.css';
import '../../css/j/je6zq0ydt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mfkbj3byg"/><path class="gr2zdlwph"/><path class="je6zq0ydt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:layer-bold"} {...others} />);
}

export default Component;

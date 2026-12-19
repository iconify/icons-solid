import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r4lcodbav.css';
import '../../css/c/cmjzm9yqp.css';
import '../../css/g/gkdn2dbmx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r4lcodbav"/><path class="cmjzm9yqp"/><path class="gkdn2dbmx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pharagraphspacing-bulk"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d0_dalq6s.css';
import '../../css/l/lwz3h7bih.css';
import '../../css/r/rpryogb2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d0_dalq6s"/><path class="lwz3h7bih"/><path class="rpryogb2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-question-bulk"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jpxp63ipw.css';
import '../../css/t/ta3y2rbgi.css';
import '../../css/j/j7ouok5_s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="jpxp63ipw"/><path class="ta3y2rbgi"/><path class="j7ouok5_s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:door"} {...others} />);
}

export default Component;

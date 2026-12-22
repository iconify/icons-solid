import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v0okju_4l.css';
import '../../css/e/eusd1gb0v.css';
import '../../css/u/u5kqlpbib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="v0okju_4l"/><path class="eusd1gb0v"/><path class="u5kqlpbib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-square-warning"} {...others} />);
}

export default Component;

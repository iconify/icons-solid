import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p4abh5vnr.css';
import '../../css/i/irz3libwc.css';
import '../../css/a/a6weswbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p4abh5vnr"/><path class="irz3libwc"/><path class="a6weswbcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-bubble-text"} {...others} />);
}

export default Component;

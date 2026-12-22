import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/moyyb3b3i.css';
import '../../css/r/radwjzd5a.css';
import '../../css/i/izclftb0c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="moyyb3b3i"/><path class="radwjzd5a"/><path class="izclftb0c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-circle-code"} {...others} />);
}

export default Component;

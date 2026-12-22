import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kvav5wb3s.css';
import '../../css/i/icz7v-s9q.css';
import '../../css/z/zmro2jo8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="kvav5wb3s"/><path class="icz7v-s9q"/><path class="zmro2jo8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:message-circle-question-mark"} {...others} />);
}

export default Component;

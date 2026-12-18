import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/w/wf6s-jbya.css';
import '../../css/h/hyycg6p-i.css';
import '../../css/m/mgj0aqbzm.css';
import '../../css/f/fkv5l0b-o.css';
import '../../css/v/vh1_xqp4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="wf6s-jbya"/><path class="hyycg6p-i"/><path class="mgj0aqbzm"/><path class="fkv5l0b-o"/><path class="vh1_xqp4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-square-favorite"} {...others} />);
}

export default Component;

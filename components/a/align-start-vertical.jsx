import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xhifefboz.css';
import '../../css/w/w6ur7qdfw.css';
import '../../css/h/hu9-iirlw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xhifefboz"/><path class="w6ur7qdfw"/><path class="hu9-iirlw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-start-vertical"} {...others} />);
}

export default Component;

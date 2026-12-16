import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pbdn0uk_a.css';
import '../../css/q/qhzj9h3mw.css';
import '../../css/o/o9onvc8nd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="pbdn0uk_a wm-k"/><path class="qhzj9h3mw wm-k"/><path class="o9onvc8nd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bamboo-sketch"} {...others} />);
}

export default Component;

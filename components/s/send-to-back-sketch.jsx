import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/ht7nx1vko.css';
import '../../css/q/qg17awxue.css';
import '../../css/h/h1l4cqbga.css';
import '../../css/l/lblusdbtd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ht7nx1vko"/><path class="qg17awxue wm-a"/><path class="h1l4cqbga wm-k"/><path class="lblusdbtd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:send-to-back-sketch"} {...others} />);
}

export default Component;

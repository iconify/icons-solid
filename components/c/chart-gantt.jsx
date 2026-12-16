import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xkx177bjs.css';
import '../../css/w/we8erbcyq.css';
import '../../css/v/vtxs58teu.css';
import '../../css/y/y4fd99b7l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow xkx177bjs"/><path class="we8erbcyq wm-shadow"/><path class="vtxs58teu"/><path class="y4fd99b7l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:chart-gantt"} {...others} />);
}

export default Component;

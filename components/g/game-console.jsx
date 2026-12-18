import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/ecpw-xbvo.css';
import '../../css/w/wlp0urz6j.css';
import '../../css/m/m89rbcyqm.css';
import '../../css/t/tpvas01js.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ecpw-xbvo"/><path class="wlp0urz6j"/><path class="m89rbcyqm"/><path class="tpvas01js"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:game-console"} {...others} />);
}

export default Component;

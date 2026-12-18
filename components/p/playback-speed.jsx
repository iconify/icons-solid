import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fgn6r2b2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fgn6r2b2a"/><line x1="4.5" x2="7" y1="8.5" y2="8.5"/><line x1="3" x2="7" y1="12" y2="12"/><line x1="4.5" x2="7" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:playback-speed"} {...others} />);
}

export default Component;

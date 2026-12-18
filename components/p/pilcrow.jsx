import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/far3tts6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="far3tts6b"/><line x1="12" x2="12" y1="4.5" y2="19.5"/><line x1="16" x2="16" y1="4.5" y2="19.5"/><line x1="12" x2="18" y1="4.5" y2="4.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pilcrow"} {...others} />);
}

export default Component;

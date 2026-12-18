import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/ved0b3poj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ved0b3poj"/><line x1="12.5" x2="20.5" y1="6.5" y2="6.5"/><line x1="3.5" x2="20.5" y1="13" y2="13"/><line x1="3.5" x2="13" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:play-queue"} {...others} />);
}

export default Component;

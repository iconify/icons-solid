import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ifmfo8sqo"/><line x1="8" x2="16" y1="7" y2="7"/><line x1="8" x2="16" y1="10.5" y2="10.5"/><line x1="8" x2="12.5" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chat-text"} {...others} />);
}

export default Component;

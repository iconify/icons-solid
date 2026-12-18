import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="20.5" x2="20.5" y1="3.5" y2="20.5"/><line x1="3.5" x2="11" y1="6.5" y2="6.5"/><line x1="14" x2="16.5" y1="6.5" y2="6.5"/><line x1="3.5" x2="16.5" y1="12" y2="12"/><line x1="3.5" x2="12" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hyphenation"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eowu0ab3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="8.5" x2="6.5" y1="4.5" y2="19.5"/><line x1="13.5" x2="11.5" y1="4.5" y2="19.5"/><line x1="4.5" x2="15.25" y1="9.5" y2="9.5"/><line x1="3.75" x2="14.5" y1="14.5" y2="14.5"/><line x1="19.75" x2="19.75" y1="4.5" y2="14.75"/><circle class="eowu0ab3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shebang"} {...others} />);
}

export default Component;

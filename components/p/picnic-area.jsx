import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4.5" x2="19.5" y1="8" y2="8"/><line x1="3.5" x2="20.5" y1="13" y2="13"/><line x1="9" x2="6" y1="8" y2="20.5"/><line x1="15" x2="18" y1="8" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:picnic-area"} {...others} />);
}

export default Component;

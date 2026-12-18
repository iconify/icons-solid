import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jazijkb-h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="15" y1="5" y2="5"/><line x1="7.5" x2="18" y1="9.5" y2="9.5"/><line x1="7.5" x2="11.5" y1="14" y2="14"/><line x1="3.5" x2="10" y1="18.5" y2="18.5"/><path class="jazijkb-h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:format-code"} {...others} />);
}

export default Component;

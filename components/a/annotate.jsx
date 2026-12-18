import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s4o55qbyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s4o55qbyp"/><line x1="3.5" x2="7.5" y1="6" y2="6"/><line x1="3.5" x2="20.5" y1="16" y2="16"/><line x1="3.5" x2="14" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:annotate"} {...others} />);
}

export default Component;

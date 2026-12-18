import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9ce2ibgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="9.5" x2="20.5" y1="4" y2="4"/><line x1="9.5" x2="16" y1="7.5" y2="7.5"/><line x1="9.5" x2="20.5" y1="16.5" y2="16.5"/><line x1="9.5" x2="16" y1="20" y2="20"/><line x1="5" x2="5" y1="7.5" y2="16.5"/><path class="z9ce2ibgh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paragraph-spacing"} {...others} />);
}

export default Component;

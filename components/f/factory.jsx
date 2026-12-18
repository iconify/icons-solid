import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lu56ac1uc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lu56ac1uc"/><line x1="7.5" x2="9" y1="16" y2="16"/><line x1="11.25" x2="12.75" y1="16" y2="16"/><line x1="15" x2="16.5" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:factory"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zpw7dy2wc.css';
import '../../css/r/rfmv_fndn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zpw7dy2wc"/><line x1="11.5" x2="11.5" y1="7.5" y2="5"/><line x1="17.5" x2="17.5" y1="7.5" y2="5"/><line x1="7.5" x2="5" y1="11.5" y2="11.5"/><line x1="7.5" x2="5" y1="17.5" y2="17.5"/><path class="rfmv_fndn"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:guides-off"} {...others} />);
}

export default Component;

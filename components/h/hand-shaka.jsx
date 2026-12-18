import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w3zdvhlzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w3zdvhlzo"/><line x1="10.5" x2="10.5" y1="12.25" y2="14.5"/><line x1="14" x2="14" y1="12.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-shaka"} {...others} />);
}

export default Component;

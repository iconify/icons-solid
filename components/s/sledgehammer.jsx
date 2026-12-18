import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iytsdgb0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iytsdgb0w"/><line x1="10.77" x2="19.36" y1="10.77" y2="19.36"/><line x1="4.73" x2="8.55" y1="9.18" y2="13"/><line x1="9.18" x2="13" y1="4.73" y2="8.55"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sledgehammer"} {...others} />);
}

export default Component;

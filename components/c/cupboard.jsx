import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e5ihoj8_u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="e5ihoj8_u"/><line x1="12" x2="12" y1="3" y2="19"/><line x1="9.5" x2="9.5" y1="9.5" y2="12.5"/><line x1="14.5" x2="14.5" y1="9.5" y2="12.5"/><line x1="6" x2="6" y1="19" y2="21"/><line x1="18" x2="18" y1="19" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cupboard"} {...others} />);
}

export default Component;

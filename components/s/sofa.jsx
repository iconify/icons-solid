import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2d6i7bkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v2d6i7bkz"/><line x1="5" x2="5" y1="19.5" y2="21"/><line x1="19" x2="19" y1="19.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sofa"} {...others} />);
}

export default Component;

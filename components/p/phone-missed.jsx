import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hgi6rxzak"/><line x1="15" x2="20" y1="4" y2="9"/><line x1="20" x2="15" y1="4" y2="9"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:phone-missed"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/syqr7ejme.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="syqr7ejme"/><line x1="16.5" x2="16.5" y1="13.5" y2="20.5"/><line x1="15.5" x2="15.5" y1="6.5" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:towel"} {...others} />);
}

export default Component;

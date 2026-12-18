import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqcdhwbgp.css';
import '../../css/e/etj9j0bqf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rqcdhwbgp"/><line x1="3" x2="8.5" y1="12.75" y2="12.75"/><path class="etj9j0bqf"/><line x1="20" x2="20" y1="7" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:api"} {...others} />);
}

export default Component;

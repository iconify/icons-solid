import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vlwvoq9lo.css';
import '../../css/o/od9q59bcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vlwvoq9lo"/><line x1="9" x2="9" y1="8.5" y2="10"/><line x1="15" x2="15" y1="8.5" y2="10"/><path class="od9q59bcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:face-id-check"} {...others} />);
}

export default Component;

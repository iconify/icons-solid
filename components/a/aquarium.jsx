import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdua0_4gu.css';
import '../../css/h/hby42rbhn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fdua0_4gu"/><path class="hby42rbhn"/><line x1="5" x2="19" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:aquarium"} {...others} />);
}

export default Component;

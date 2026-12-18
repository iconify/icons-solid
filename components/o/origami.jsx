import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/szvj6fbrq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="szvj6fbrq"/><line x1="17.5" x2="21.25" y1="15" y2="10.25"/><line x1="9" x2="15.5" y1="13" y2="13"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:origami"} {...others} />);
}

export default Component;

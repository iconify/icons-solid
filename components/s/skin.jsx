import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qpgdzccfz.css';
import '../../css/m/mh9jqwb2c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qpgdzccfz"/><path class="mh9jqwb2c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:skin"} {...others} />);
}

export default Component;

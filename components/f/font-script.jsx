import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rwuxs4bhb.css';
import '../../css/t/tyo3wiffs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rwuxs4bhb"/><path class="tyo3wiffs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:font-script"} {...others} />);
}

export default Component;

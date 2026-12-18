import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nyc7zsboz.css';
import '../../css/e/eqz11gb0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nyc7zsboz"/><path class="eqz11gb0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cpu-shield"} {...others} />);
}

export default Component;

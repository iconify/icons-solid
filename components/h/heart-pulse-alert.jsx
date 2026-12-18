import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/spl6a1bng.css';
import '../../css/s/sh0gqhbek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="spl6a1bng"/><path class="sh0gqhbek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:heart-pulse-alert"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ky0ba6bpm.css';
import '../../css/l/lnyymukzi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ky0ba6bpm"/><line x1="12.09" x2="4.5" y1="10.41" y2="18"/><rect class="lnyymukzi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:build"} {...others} />);
}

export default Component;

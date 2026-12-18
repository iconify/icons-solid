import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjpy42oer.css';
import '../../css/g/gehcqdxwu.css';
import '../../css/k/k4wspabnl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fjpy42oer"/><path class="gehcqdxwu"/><rect class="k4wspabnl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sandwich"} {...others} />);
}

export default Component;

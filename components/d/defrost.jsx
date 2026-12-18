import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tp-1n2e4f.css';
import '../../css/m/m8h-tbywy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tp-1n2e4f"/><path class="m8h-tbywy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:defrost"} {...others} />);
}

export default Component;

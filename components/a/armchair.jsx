import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gmltf_btd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gmltf_btd"/><line x1="6" x2="6" y1="20" y2="21.25"/><line x1="18" x2="18" y1="20" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:armchair"} {...others} />);
}

export default Component;

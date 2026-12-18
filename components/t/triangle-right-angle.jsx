import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n6n_gmbvi.css';
import '../../css/f/fmytvcaqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n6n_gmbvi"/><path class="fmytvcaqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:triangle-right-angle"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/phwe5rzrs.css';
import '../../css/f/fv3d78vkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="phwe5rzrs"/><path class="fv3d78vkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trending-up"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvy3fcc2o.css';
import '../../css/y/ymcyqnffw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bvy3fcc2o"/><path class="ymcyqnffw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:home-heart"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a7q8jib6e.css';
import '../../css/p/pbbx5zjxk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="a7q8jib6e"/><path class="pbbx5zjxk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-cheering"} {...others} />);
}

export default Component;

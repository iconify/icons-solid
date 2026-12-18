import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b2s5w7bvz.css';
import '../../css/y/y8bwj6ban.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="b2s5w7bvz"/><path class="y8bwj6ban"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shutter-speed"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ux2phj93n.css';
import '../../css/x/xim37-bfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ux2phj93n"/><line x1="5" x2="19" y1="7.5" y2="7.5"/><path class="xim37-bfp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:shorts"} {...others} />);
}

export default Component;

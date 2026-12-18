import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hun2z5r2p.css';
import '../../css/c/cmik47b1j.css';
import '../../css/z/zs9n7mi1e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="hun2z5r2p"/><circle class="cmik47b1j"/><path class="zs9n7mi1e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:couple"} {...others} />);
}

export default Component;

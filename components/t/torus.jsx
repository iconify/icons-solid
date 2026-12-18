import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mqm0neb3m.css';
import '../../css/o/owt_8fbjb.css';
import '../../css/m/mttb9m7hg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mqm0neb3m"/><path class="owt_8fbjb"/><path class="mttb9m7hg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:torus"} {...others} />);
}

export default Component;

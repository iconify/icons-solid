import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vi55jbw-r.css';
import '../../css/k/k1aa7fbdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vi55jbw-r"/><path class="k1aa7fbdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:farmer"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n6ms1u42e.css';
import '../../css/d/dz0zfxenq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n6ms1u42e"/><path class="dz0zfxenq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:monitor-lock"} {...others} />);
}

export default Component;

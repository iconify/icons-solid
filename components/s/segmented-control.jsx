import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i9ylepbex.css';
import '../../css/y/yn4nj6f3r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="i9ylepbex"/><rect class="yn4nj6f3r"/><line x1="15" x2="18" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:segmented-control"} {...others} />);
}

export default Component;

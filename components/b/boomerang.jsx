import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/oiur3-fid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="oiur3-fid"/><line x1="3" x2="7" y1="8.5" y2="8.5"/><line x1="3" x2="5" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boomerang"} {...others} />);
}

export default Component;

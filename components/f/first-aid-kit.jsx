import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6soqjb4o.css';
import '../../css/n/ntq2smm3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="z6soqjb4o"/><path class="ntq2smm3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:first-aid-kit"} {...others} />);
}

export default Component;

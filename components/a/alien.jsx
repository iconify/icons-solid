import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yfko7kpar.css';
import '../../css/g/gn40vmbpa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yfko7kpar"/><path class="gn40vmbpa"/><line x1="11" x2="13" y1="17.25" y2="17.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:alien"} {...others} />);
}

export default Component;

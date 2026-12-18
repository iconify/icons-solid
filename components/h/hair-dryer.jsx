import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xfy1woopk.css';
import '../../css/y/yeomeybhi.css';
import '../../css/n/nz1-9nbfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xfy1woopk"/><circle class="yeomeybhi"/><path class="nz1-9nbfa"/><line x1="16.5" x2="16.5" y1="3.25" y2="13.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hair-dryer"} {...others} />);
}

export default Component;

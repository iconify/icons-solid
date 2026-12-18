import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uf1t2nivg.css';
import '../../css/h/hxfdokbbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uf1t2nivg"/><line x1="5" x2="5" y1="16.75" y2="20.5"/><path class="hxfdokbbi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gateway"} {...others} />);
}

export default Component;

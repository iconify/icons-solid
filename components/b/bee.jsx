import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y7qbk3b1q.css';
import '../../css/t/tc-11ccav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y7qbk3b1q"/><path class="tc-11ccav"/><line x1="10" x2="10" y1="10.85" y2="19.15"/><line x1="14" x2="14" y1="10.85" y2="19.15"/><line x1="5.25" x2="2.75" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bee"} {...others} />);
}

export default Component;

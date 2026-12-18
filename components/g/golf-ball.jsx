import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ua36z6mem.css';
import '../../css/j/j9f1hptqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ua36z6mem"/><path class="j9f1hptqg"/><line x1="12" x2="12" y1="19.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:golf-ball"} {...others} />);
}

export default Component;

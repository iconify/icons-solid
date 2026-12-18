import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xj2dawb0g.css';
import '../../css/r/r4n3y-bnx.css';
import '../../css/j/j6tnw9bdc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xj2dawb0g"/><line x1="18" x2="19.25" y1="12.5" y2="6"/><circle class="r4n3y-bnx"/><path class="j6tnw9bdc"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:router-off"} {...others} />);
}

export default Component;

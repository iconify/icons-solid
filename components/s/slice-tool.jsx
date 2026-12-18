import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dr57a805n.css';
import '../../css/k/kuihr8p0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dr57a805n"/><path class="kuihr8p0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:slice-tool"} {...others} />);
}

export default Component;

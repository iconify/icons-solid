import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jahx_ed0a.css';
import '../../css/q/qv15d87om.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="jahx_ed0a"/><path class="qv15d87om"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:key"} {...others} />);
}

export default Component;

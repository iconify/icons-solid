import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_vrdeb4a.css';
import '../../css/m/mnm2lybij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m_vrdeb4a"/><path class="mnm2lybij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:head-idea"} {...others} />);
}

export default Component;

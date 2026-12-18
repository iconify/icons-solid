import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_vrdeb4a.css';
import '../../css/k/kpjt0oh_b.css';
import '../../css/g/g_ia0-qvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m_vrdeb4a"/><path class="kpjt0oh_b"/><circle class="g_ia0-qvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:head-gear"} {...others} />);
}

export default Component;

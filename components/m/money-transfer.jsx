import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ldch_rb3e.css';
import '../../css/n/ngshhsxmq.css';
import '../../css/m/m_wo7rbeo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ldch_rb3e"/><circle class="ngshhsxmq"/><line x1="4" x2="20" y1="5.5" y2="5.5"/><path class="m_wo7rbeo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:money-transfer"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t1f7cabqt.css';
import '../../css/v/vx8fko-1m.css';
import '../../css/m/m_ao3vbsg.css';
import '../../css/m/mmecixbwd.css';
import '../../css/g/gzfvbkbql.css';
import '../../css/g/ggujzac4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="t1f7cabqt"/><path class="vx8fko-1m"/><path class="m_ao3vbsg"/><path class="mmecixbwd"/><path class="gzfvbkbql"/><path class="ggujzac4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:printer-check"} {...others} />);
}

export default Component;

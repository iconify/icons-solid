import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/ti52f007s.css';
import '../../css/m/m_mq_97mt.css';
import '../../css/h/hsfex19yj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="ti52f007s wm-deco"/><path class="m_mq_97mt wm-k"/><path class="hsfex19yj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kayak-blueprint"} {...others} />);
}

export default Component;

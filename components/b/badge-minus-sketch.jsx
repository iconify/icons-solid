import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/ah3sdzbsl.css';
import '../../css/d/dbdm61b5z.css';
import '../../css/c/cob27gc2h.css';
import '../../css/m/mqff_hhku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ah3sdzbsl"/><path class="dbdm61b5z wm-a"/><path class="cob27gc2h wm-k"/><path class="mqff_hhku wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:badge-minus-sketch"} {...others} />);
}

export default Component;

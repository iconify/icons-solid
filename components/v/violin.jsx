import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/pei-eibcg.css';
import '../../css/o/ovdl41f5a.css';
import '../../css/t/t35-zwj7h.css';
import '../../css/v/v_x59if2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="pei-eibcg wm-k"/><path class="ovdl41f5a wm-a"/><path class="t35-zwj7h"/><path class="v_x59if2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:violin"} {...others} />);
}

export default Component;

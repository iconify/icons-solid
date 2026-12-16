import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/szqji1bka.css';
import '../../css/c/c_l_cpept.css';
import '../../css/o/o4hcilcbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="szqji1bka wm-k"/><path class="c_l_cpept wm-k"/><path class="o4hcilcbq wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:skateboard-sketch"} {...others} />);
}

export default Component;

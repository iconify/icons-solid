import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/behr7yiti.css';
import '../../css/d/dshc1pbou.css';
import '../../css/u/unj_-qflm.css';
import '../../css/v/v346qmb0h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="behr7yiti wm-k"/><path class="dshc1pbou wm-k"/><path class="unj_-qflm"/><path class="v346qmb0h wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:banknote-arrow-up"} {...others} />);
}

export default Component;

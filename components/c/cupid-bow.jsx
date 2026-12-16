import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/ye8ymsbgu.css';
import '../../css/w/wkpd9lb-e.css';
import '../../css/o/oh-4_nbmj.css';
import '../../css/p/pamudk8fm.css';
import '../../css/o/o3-4v1b8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow ye8ymsbgu"/><path class="wkpd9lb-e"/><path class="oh-4_nbmj wm-a"/><path class="pamudk8fm"/><path class="o3-4v1b8u wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:cupid-bow"} {...others} />);
}

export default Component;

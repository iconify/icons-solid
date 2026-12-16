import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zml_12xeh.css';
import '../../css/w/w41lunb1x.css';
import '../../css/c/cx0ubjbvd.css';
import '../../css/z/zeym78cle.css';
import '../../css/z/zaom8e59j.css';
import '../../css/l/lpnc8v3lz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow zml_12xeh"/><path class="w41lunb1x"/><path class="cx0ubjbvd"/><path class="zeym78cle"/><path class="zaom8e59j"/><path class="lpnc8v3lz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:contact-round"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/d0ui_zbvg.css';
import '../../css/h/h-zza8awz.css';
import '../../css/p/plsectwwl.css';
import '../../css/h/h6cgjpjid.css';
import '../../css/b/bczrz7t7i.css';
import '../../css/b/bgv33eb8p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="d0ui_zbvg wm-shadow"/><path class="h-zza8awz"/><path class="plsectwwl"/><path class="h6cgjpjid"/><path class="bczrz7t7i"/><path class="bgv33eb8p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:wallet-minimal"} {...others} />);
}

export default Component;

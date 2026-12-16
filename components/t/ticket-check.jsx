import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bym5knbka.css';
import '../../css/t/tnqg6vbmg.css';
import '../../css/r/rbe6jwb9i.css';
import '../../css/m/m12fkgbdp.css';
import '../../css/i/ibsw-jbkc.css';
import '../../css/g/gj7zjnb_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="bym5knbka wm-shadow"/><path class="tnqg6vbmg"/><path class="rbe6jwb9i"/><path class="m12fkgbdp"/><path class="ibsw-jbkc"/><path class="gj7zjnb_e wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:ticket-check"} {...others} />);
}

export default Component;

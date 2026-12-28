import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/brbf7obdx.css';
import '../../css/i/iohm7z9kg.css';
import '../../css/z/zxq6ee-cb.css';
import '../../css/z/z-wmy2x9z.css';
import '../../css/i/iuotg8b-l.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><linearGradient id="SVGQBy1NRoG" x1="5.302" x2="20.44" y1="19.216" y2="19.216" gradientUnits="userSpaceOnUse"><stop offset="0" class="brbf7obdx"/><stop offset=".8" class="iohm7z9kg"/></linearGradient></defs><path class="zxq6ee-cb"/><path fill="url(#SVGQBy1NRoG)" class="z-wmy2x9z"/><path class="iuotg8b-l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:google-contacts-2026"} {...others} />);
}

export default Component;

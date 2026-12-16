import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zc3svkblt.css';
import '../../css/p/pig3jts7f.css';
import '../../css/i/i024qdbhw.css';
import '../../css/x/x0fgtgbwy.css';
import '../../css/a/arttb3bed.css';
import '../../css/g/gdt0f5sax.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow zc3svkblt"/><path class="pig3jts7f"/><path class="i024qdbhw"/><path class="x0fgtgbwy"/><path class="arttb3bed"/><path class="gdt0f5sax"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:badge-plus"} {...others} />);
}

export default Component;

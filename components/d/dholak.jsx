import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/exef314my.css';
import '../../css/e/e52oecbrc.css';
import '../../css/n/n3smwueha.css';
import '../../css/u/u4d7tbccr.css';
import '../../css/u/ulwd6ab2d.css';
import '../../css/r/r83jdxbbd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="exef314my wm-shadow"/><path class="e52oecbrc"/><path class="n3smwueha"/><path class="u4d7tbccr"/><path class="ulwd6ab2d"/><path class="r83jdxbbd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:dholak"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xlne7obmn.css';
import '../../css/w/wgnfdbbso.css';
import '../../css/f/f253fb81r.css';
import '../../css/d/d1y94ke-s.css';

const viewBox = {"width":100,"height":100};
const content = `<g class="ft5dv1b6b"><path fill="url(#SVGgwGE5deW)" class="xlne7obmn"/><defs><linearGradient id="SVGgwGE5deW" x1="133.25" x2="24.92" y1="109.05" y2="-12.56" gradientUnits="userSpaceOnUse"><stop offset=".25" class="wgnfdbbso"/><stop offset=".7" class="f253fb81r"/><stop offset="1" class="d1y94ke-s"/></linearGradient></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:muse"} {...others} />);
}

export default Component;

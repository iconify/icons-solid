import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nbk05b36b.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/x1mypodcz.css';
import '../../css/a/ahtm-vb6k.css';
import '../../css/w/wka0kgbzl.css';
import '../../css/z/zi1h0y34g.css';
import '../../css/e/ee2cbm-lk.css';

const viewBox = {"width":640,"height":480};
const content = `<defs><clipPath id="SVGSJkC5dXi"><path class="nbk05b36b"/></clipPath></defs><g clip-path="url(#SVGSJkC5dXi)" transform="scale(.9375)" class="d2kvgvbvc"><path class="x1mypodcz"/><path class="ahtm-vb6k"/><path class="wka0kgbzl"/><path class="zi1h0y34g"/><path class="ee2cbm-lk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tg-4x3"} {...others} />);
}

export default Component;

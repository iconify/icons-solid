import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b-eup32_f.css';
import '../../css/x/x1oqdw3ab.css';
import '../../css/j/js5xgbc4e.css';
import '../../css/k/k05n1gbkm.css';

const viewBox = {"width":2000,"height":1986};
const content = `<g class="ft5dv1b6b"><path class="b-eup32_f"/><rect fill="url(#SVGcphhPeCP)" transform="matrix(1 0 0 -1 380.933 1618.59)" class="x1oqdw3ab"/><rect fill="url(#SVGGIVIvcUf)" transform="matrix(0 1 1 0 380.933 0)" class="js5xgbc4e"/><defs><linearGradient id="SVGcphhPeCP" x1="737.91" x2="737.91" y1="809.263" y2="326.273" gradientUnits="userSpaceOnUse"><stop class="k05n1gbkm"/><stop offset="1"/></linearGradient><linearGradient id="SVGGIVIvcUf" x1="737.664" x2="737.664" y1="809.533" y2="326.382" gradientUnits="userSpaceOnUse"><stop class="k05n1gbkm"/><stop offset="1"/></linearGradient></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:layerwise-light"} {...others} />);
}

export default Component;

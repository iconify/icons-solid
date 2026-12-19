import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k0gey7bkg.css';
import '../../css/o/ogvm2zbgs.css';
import '../../css/d/dwrhg-b5z.css';
import '../../css/h/hmt31wfuj.css';
import '../../css/f/fyix91mqu.css';
import '../../css/b/bugmheb3w.css';
import '../../css/y/y_j83fbyu.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k0gey7bkg"/><path class="ogvm2zbgs"/><path class="dwrhg-b5z"/></g><g clip-path="url(#SVG6WNJNcPe)" class="hmt31wfuj"><path class="fyix91mqu"/><path class="bugmheb3w"/><path class="y_j83fbyu"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:paintbucket-duotone"} {...others} />);
}

export default Component;

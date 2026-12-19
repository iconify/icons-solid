import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/caog0qvka.css';
import '../../css/z/z-n7nwbpg.css';
import '../../css/i/i8ipu1brj.css';
import '../../css/d/dpiifmjki.css';
import '../../css/c/c7p1gykxd.css';
import '../../css/d/d3z85w6ff.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="caog0qvka"><path class="z-n7nwbpg"/><path class="i8ipu1brj"/><path class="dpiifmjki"/><path class="c7p1gykxd"/><path class="d3z85w6ff"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ruler-twotone"} {...others} />);
}

export default Component;

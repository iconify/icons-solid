import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vtq1bmb9k.css';
import '../../css/d/d3psbrbpo.css';
import '../../css/z/z82emflag.css';
import '../../css/x/xlxt4tbfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vtq1bmb9k"/><path class="d3psbrbpo"/></g><path class="z82emflag"/><path class="xlxt4tbfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sun-duotone"} {...others} />);
}

export default Component;

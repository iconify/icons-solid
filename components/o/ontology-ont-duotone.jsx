import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/ptyzu2lgi.css';
import '../../css/u/uair-mbwc.css';
import '../../css/x/xna-dyb7t.css';
import '../../css/n/njx9v27qw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ptyzu2lgi"/><path class="uair-mbwc"/></g><path class="xna-dyb7t"/><path class="njx9v27qw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ontology-ont-duotone"} {...others} />);
}

export default Component;

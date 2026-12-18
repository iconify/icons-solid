import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gx1pj4l5p.css';
import '../../css/g/ghsq5vmpa.css';
import '../../css/r/r-ltuebsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gx1pj4l5p"/><line x1="7.5" x2="11.5" y1="12.5" y2="12.5"/><circle class="ghsq5vmpa"/><path class="r-ltuebsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mobile-router"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g6-595cxt.css';
import '../../css/y/yog3lx4lx.css';
import '../../css/o/ohy39veqw.css';
import '../../css/h/h_izbqb6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g6-595cxt"/><path class="yog3lx4lx"/></g><path class="ohy39veqw"/><path class="h_izbqb6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-duotone"} {...others} />);
}

export default Component;

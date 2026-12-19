import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rkyi03baj.css';
import '../../css/b/b5k49ex5i.css';
import '../../css/h/h_izbqb6c.css';
import '../../css/b/bmtv3omdd.css';
import '../../css/d/djqxmqcyw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rkyi03baj"/><path class="b5k49ex5i"/></g><path class="h_izbqb6c"/><path class="bmtv3omdd"/><path class="djqxmqcyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:location-cross-duotone"} {...others} />);
}

export default Component;

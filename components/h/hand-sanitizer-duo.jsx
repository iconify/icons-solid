import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rt7zwjbnd.css';
import '../../css/j/jab19tb5r.css';
import '../../css/d/dsw0gkb3y.css';
import '../../css/k/kd5qub8gb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rt7zwjbnd"/><path class="jab19tb5r wm-a"/><path class="dsw0gkb3y"/><path class="kd5qub8gb wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-sanitizer-duo"} {...others} />);
}

export default Component;

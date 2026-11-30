import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pessi9csh.css';
import '../../css/u/ux5rtfbwg.css';
import '../../css/s/s1ogurb9i.css';
import '../../css/b/bofsztbjw.css';
import '../../css/h/h5ljs8bra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pessi9csh"/><path class="ux5rtfbwg"/><path class="s1ogurb9i"/><path class="bofsztbjw"/><path class="h5ljs8bra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sparkles-stars-filled"} {...others} />);
}

export default Component;

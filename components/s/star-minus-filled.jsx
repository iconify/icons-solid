import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u_xrrsq8l.css';
import '../../css/o/okp7pp4nk.css';
import '../../css/v/v3pi8klin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u_xrrsq8l"/><path class="okp7pp4nk"/><path class="v3pi8klin"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:star-minus-filled"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tooa0w7rj.css';
import '../../css/g/grtpiv_1l.css';
import '../../css/f/ffwaozrbk.css';
import '../../css/z/zq8kbcbtk.css';
import '../../css/w/w0060sbmi.css';
import '../../css/h/hnw8eebdb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tooa0w7rj"/><path class="grtpiv_1l"/><path class="ffwaozrbk"/><path class="zq8kbcbtk"/><path class="tooa0w7rj"/><path class="w0060sbmi"/><path class="grtpiv_1l"/><path class="hnw8eebdb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:binoculars-duotone"} {...others} />);
}

export default Component;

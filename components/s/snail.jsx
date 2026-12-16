import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/elwoe5hqw.css';
import '../../css/d/d247xcbdd.css';
import '../../css/q/qcfltg46u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="elwoe5hqw"/><path class="d247xcbdd"/><path class="qcfltg46u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:snail"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hjhmb9bfl.css';
import '../../css/p/py_x0ubxf.css';
import '../../css/d/dpxekxbmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hjhmb9bfl"/><path class="py_x0ubxf"/><path class="dpxekxbmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:school-bell"} {...others} />);
}

export default Component;

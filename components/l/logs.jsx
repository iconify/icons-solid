import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dhpbir5ih.css';
import '../../css/j/ji5-fnfqt.css';
import '../../css/h/htgq620ov.css';
import '../../css/w/w0hvrxb0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="dhpbir5ih"/><path class="ji5-fnfqt"/><path class="htgq620ov"/><path class="w0hvrxb0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:logs"} {...others} />);
}

export default Component;

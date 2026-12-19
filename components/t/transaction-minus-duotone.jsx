import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/akf-8bbra.css';
import '../../css/x/xcqpoz7xg.css';
import '../../css/x/x-mlfhr9b.css';
import '../../css/m/mo1s1pblp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="akf-8bbra"/><path class="xcqpoz7xg"/></g><path class="x-mlfhr9b"/><path class="mo1s1pblp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:transaction-minus-duotone"} {...others} />);
}

export default Component;

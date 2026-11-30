import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qih5d1i7e.css';
import '../../css/t/t1fr_sewh.css';
import '../../css/t/til-9bcry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="qih5d1i7e"/><path class="t1fr_sewh"/><path class="til-9bcry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bacteria"} {...others} />);
}

export default Component;

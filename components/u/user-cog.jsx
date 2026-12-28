import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vcdq6y4pa.css';
import '../../css/h/hp3f9b56u.css';
import '../../css/i/ioymjibtb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vcdq6y4pa"/><path class="hp3f9b56u"/><path class="ioymjibtb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:user-cog"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qtczwnbce.css';
import '../../css/s/s_iocd75g.css';
import '../../css/j/jmdsambvg.css';
import '../../css/h/hodycccvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="qtczwnbce wm-shadow"/><path class="s_iocd75g wm-shadow"/><path class="jmdsambvg"/><path class="hodycccvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:arrow-right-left"} {...others} />);
}

export default Component;

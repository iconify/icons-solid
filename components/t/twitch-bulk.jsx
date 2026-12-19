import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/x/x9p-ipy1r.css';
import '../../css/q/qev1a_bvi.css';
import '../../css/d/d3apw30bp.css';

const viewBox = {"width":24,"height":24};
const content = `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="x9p-ipy1r"/><path class="qev1a_bvi"/><path class="d3apw30bp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:twitch-bulk"} {...others} />);
}

export default Component;

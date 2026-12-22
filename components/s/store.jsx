import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sxttz-b7w.css';
import '../../css/a/ahhqtvflo.css';
import '../../css/n/nsyn9oblc.css';
import '../../css/v/vj4-9ub3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sxttz-b7w"/><path class="ahhqtvflo"/><rect class="nsyn9oblc"/><path class="vj4-9ub3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:store"} {...others} />);
}

export default Component;

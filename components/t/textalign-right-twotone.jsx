import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaneucc_s.css';
import '../../css/u/ufter-yrf.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/f/filyedt1a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kaneucc_s"/><path class="ufter-yrf"/><path class="xcja4qb9i"/><path class="filyedt1a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-right-twotone"} {...others} />);
}

export default Component;

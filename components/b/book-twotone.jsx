import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jui492bde.css';
import '../../css/m/maypgpb1e.css';
import '../../css/i/iwb-cqb_s.css';
import '../../css/u/u1vvggbza.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jui492bde"/><path class="maypgpb1e"/><path class="iwb-cqb_s"/><path class="u1vvggbza"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-twotone"} {...others} />);
}

export default Component;

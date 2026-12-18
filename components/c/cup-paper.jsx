import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/puqdvmyhl.css';
import '../../css/e/epfdwwb7h.css';
import '../../css/x/xcdaif28u.css';
import '../../css/q/q9-s4sbmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="puqdvmyhl"/><path class="epfdwwb7h"/><path class="xcdaif28u"/><path class="q9-s4sbmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cup-paper"} {...others} />);
}

export default Component;

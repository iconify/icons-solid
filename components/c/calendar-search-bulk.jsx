import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zwf_t_ftx.css';
import '../../css/p/pit-peb6o.css';
import '../../css/c/cqe1g96ci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zwf_t_ftx"/><path class="pit-peb6o"/><path class="cqe1g96ci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-search-bulk"} {...others} />);
}

export default Component;

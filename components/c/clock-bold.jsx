import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tyzhd2b9o.css';
import '../../css/v/vcgi5yb7x.css';
import '../../css/h/hn7udwb4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tyzhd2b9o"/><path class="vcgi5yb7x"/><path class="hn7udwb4m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clock-bold"} {...others} />);
}

export default Component;

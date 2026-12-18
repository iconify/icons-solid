import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/y/y6x57nb8d.css';
import '../../css/k/kiitzlbda.css';
import '../../css/t/tli3onbbv.css';
import '../../css/g/g3u5ubcbv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="y6x57nb8d"/><path class="kiitzlbda"/><path class="tli3onbbv"/><path class="g3u5ubcbv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:euro-square"} {...others} />);
}

export default Component;

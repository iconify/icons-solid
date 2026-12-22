import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mv_lzlb9l.css';
import '../../css/o/o_vt39_3i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mv_lzlb9l"/><path class="o_vt39_3i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:pie-chart"} {...others} />);
}

export default Component;

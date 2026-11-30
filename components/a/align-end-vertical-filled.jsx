import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ltfwnzp0q.css';
import '../../css/r/r-_3m1bwc.css';
import '../../css/z/zfilwwbrz.css';
import '../../css/o/oi0esej3i.css';
import '../../css/l/lcjryzm1i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ltfwnzp0q"/><path class="r-_3m1bwc"/><path class="zfilwwbrz"/><path class="oi0esej3i"/><path class="lcjryzm1i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-end-vertical-filled"} {...others} />);
}

export default Component;

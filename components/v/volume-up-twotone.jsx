import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sqyq1r_ny.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/u/u4xj3fbho.css';
import '../../css/f/f-e7xcgmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="sqyq1r_ny"/><g class="q6jngzbaq"><path class="u4xj3fbho"/><path class="f-e7xcgmp"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-up-twotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sqyq1r_ny.css';
import '../../css/y/ym_k4nb3x.css';
import '../../css/w/w8lk7wbkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="sqyq1r_ny"/><path class="ym_k4nb3x"/><path class="w8lk7wbkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-up"} {...others} />);
}

export default Component;

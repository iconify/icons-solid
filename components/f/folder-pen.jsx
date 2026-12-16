import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/t920yoqrc.css';
import '../../css/q/qlmwacche.css';
import '../../css/t/tq6os5bjc.css';
import '../../css/d/d3lho_a9e.css';
import '../../css/l/l-jgwrb5y.css';
import '../../css/t/tj_07-biy.css';
import '../../css/w/w8ihfcyep.css';
import '../../css/o/or1-nbbre.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="t920yoqrc wm-shadow"/><path class="qlmwacche wm-s"/><path class="tq6os5bjc wm-shadow"/><path class="d3lho_a9e"/><path class="l-jgwrb5y"/><path class="tj_07-biy wm-s"/><path class="w8ihfcyep wm-s"/><path class="or1-nbbre wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:folder-pen"} {...others} />);
}

export default Component;

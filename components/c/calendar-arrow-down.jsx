import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/du4ahhbzr.css';
import '../../css/o/or5-jh7no.css';
import '../../css/d/d6wacnyml.css';
import '../../css/c/cmawivbrs.css';
import '../../css/y/yyvrcgxzq.css';
import '../../css/g/gaulvfbcq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="du4ahhbzr"/><path class="or5-jh7no"/><path class="d6wacnyml"/><path class="cmawivbrs"/><path class="yyvrcgxzq"/><path class="gaulvfbcq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-arrow-down"} {...others} />);
}

export default Component;

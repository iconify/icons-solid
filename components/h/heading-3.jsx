import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bq7pcobdx.css';
import '../../css/o/olq8jsd5q.css';
import '../../css/d/djcsn3ntq.css';
import '../../css/p/pj_4rgb8m.css';
import '../../css/j/j3eaoac-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="bq7pcobdx"/><path class="olq8jsd5q"/><path class="djcsn3ntq"/><path class="pj_4rgb8m"/><path class="j3eaoac-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:heading-3"} {...others} />);
}

export default Component;

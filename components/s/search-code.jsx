import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wowe9jk4g.css';
import '../../css/u/u9box-_2l.css';
import '../../css/g/gy7nq373c.css';
import '../../css/p/pszbcab6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="wowe9jk4g"/><path class="u9box-_2l"/><path class="gy7nq373c"/><path class="pszbcab6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:search-code"} {...others} />);
}

export default Component;

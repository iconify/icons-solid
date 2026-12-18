import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hbcjzqbyf.css';
import '../../css/u/u5w1th0db.css';
import '../../css/p/p6fmyxbzp.css';
import '../../css/v/vnxlet0zz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="hbcjzqbyf"/><path class="u5w1th0db"/><path class="p6fmyxbzp"/><path class="vnxlet0zz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-programming"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/il6dou0fe.css';
import '../../css/y/ys_r2ob0i.css';
import '../../css/w/wh1zgijdj.css';
import '../../css/e/e_1zk7pvq.css';
import '../../css/m/mm676vkwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="il6dou0fe"/><path class="ys_r2ob0i"/><path class="wh1zgijdj"/><path class="e_1zk7pvq"/><path class="mm676vkwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:menu-board"} {...others} />);
}

export default Component;

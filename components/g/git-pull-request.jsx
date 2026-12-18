import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2hyaab2l.css';
import '../../css/i/iaji0abaq.css';
import '../../css/m/mhcz3692u.css';
import '../../css/d/d1be7rbnb.css';
import '../../css/w/wb5hbsbzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="f2hyaab2l"/><circle class="iaji0abaq"/><circle class="mhcz3692u"/><line x1="6.5" x2="6.5" y1="7.75" y2="16.25"/><path class="d1be7rbnb"/><path class="wb5hbsbzt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:git-pull-request"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mubyci2pi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vshu5c8zt.css';
import '../../css/u/upvrx8bxt.css';
import '../../css/a/a6hzp0bxn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mubyci2pi secondary"/><g class="dt0cm9dhy primary"><path class="vshu5c8zt"/><path class="upvrx8bxt"/><path class="a6hzp0bxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:playstation-duo"} {...others} />);
}

export default Component;

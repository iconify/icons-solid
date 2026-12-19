import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qej6uip7e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gjjclqeyt.css';
import '../../css/t/tvnbg8bcc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qej6uip7e secondary"/><g class="dt0cm9dhy primary"><path class="gjjclqeyt"/><path class="tvnbg8bcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:tide-falling-duo"} {...others} />);
}

export default Component;

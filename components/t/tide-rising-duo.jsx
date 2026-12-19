import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ufr8g4i6j.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gjjclqeyt.css';
import '../../css/c/cyu6bpbvj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary ufr8g4i6j"/><g class="dt0cm9dhy primary"><path class="gjjclqeyt"/><path class="cyu6bpbvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:tide-rising-duo"} {...others} />);
}

export default Component;

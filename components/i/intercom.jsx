import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iytcvwbwg.css';
import '../../css/i/in2891tur.css';
import '../../css/t/tirf0kt8u.css';
import '../../css/b/b-130br5q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iytcvwbwg"/><path class="in2891tur"/><path class="tirf0kt8u"/><path class="b-130br5q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:intercom"} {...others} />);
}

export default Component;

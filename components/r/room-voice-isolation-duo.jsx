import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r72mhfb0c.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c8k6pfw8t.css';
import '../../css/i/isahlybkq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r72mhfb0c secondary"/><g class="dt0cm9dhy primary"><path class="c8k6pfw8t"/><path class="isahlybkq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:room-voice-isolation-duo"} {...others} />);
}

export default Component;

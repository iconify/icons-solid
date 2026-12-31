import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/l/lqg8lab2m.css';
import '../../css/q/q6j6feh9p.css';
import '../../css/x/x54flmb9c.css';
import '../../css/j/j5tjbj7qv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG9tqakbow" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="lqg8lab2m"/></mask></defs><g mask="url(#SVG9tqakbow)"><path class="q6j6feh9p"/></g><g mask="url(#SVG9tqakbow)"><path class="x54flmb9c"/></g><path class="j5tjbj7qv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:locate-off"} {...others} />);
}

export default Component;

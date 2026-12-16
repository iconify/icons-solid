import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u36big2va.css';
import '../../css/u/uinohok0v.css';
import '../../css/h/h4nr7jkhi.css';
import '../../css/f/frznwwf9h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u36big2va"/><path class="uinohok0v"/><path class="h4nr7jkhi"/><path class="frznwwf9h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:self-hosting"} {...others} />);
}

export default Component;

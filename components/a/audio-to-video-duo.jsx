import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iaolnid5s.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/upt9s283v.css';
import '../../css/l/ll3__6q8w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iaolnid5s secondary"/><g class="dt0cm9dhy primary"><path class="upt9s283v"/><path class="ll3__6q8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:audio-to-video-duo"} {...others} />);
}

export default Component;

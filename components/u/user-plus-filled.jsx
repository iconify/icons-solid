import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wsoooh9ac.css';
import '../../css/g/gpifw7shz.css';
import '../../css/n/nyeqy1xus.css';
import '../../css/o/o2dydi33t.css';
import '../../css/l/llk534lwt.css';
import '../../css/i/ihyblcvqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wsoooh9ac"/><path class="gpifw7shz"/><path class="nyeqy1xus"/><path class="o2dydi33t"/><path class="llk534lwt"/><path class="ihyblcvqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-plus-filled"} {...others} />);
}

export default Component;

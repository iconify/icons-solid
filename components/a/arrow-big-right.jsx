import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xarw8ab9i.css';
import '../../css/i/i1vrlvdmd.css';
import '../../css/s/sjovlxqqy.css';
import '../../css/s/ssu6uql4m.css';
import '../../css/d/dojqznbwp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow xarw8ab9i"/><path class="i1vrlvdmd"/><path class="sjovlxqqy"/><path class="ssu6uql4m"/><path class="dojqznbwp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:arrow-big-right"} {...others} />);
}

export default Component;

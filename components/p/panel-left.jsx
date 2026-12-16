import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l9gg5njwy.css';
import '../../css/g/g6n7ww_xe.css';
import '../../css/k/kqo6j2bru.css';
import '../../css/k/k65i0s3aa.css';
import '../../css/c/c-f1_skjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="l9gg5njwy wm-shadow"/><path class="g6n7ww_xe"/><path class="kqo6j2bru"/><path class="k65i0s3aa"/><path class="c-f1_skjs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:panel-left"} {...others} />);
}

export default Component;

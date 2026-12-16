import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/f_2fhy3sl.css';
import '../../css/m/mwongenbb.css';
import '../../css/u/upo0rhbsd.css';
import '../../css/n/ndroq885w.css';
import '../../css/t/tw_ffybks.css';
import '../../css/d/d13ktuchq.css';
import '../../css/m/mwbsu6bij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="f_2fhy3sl wm-shadow"/><path class="mwongenbb"/><path class="upo0rhbsd"/><path class="ndroq885w"/><path class="tw_ffybks"/><path class="d13ktuchq"/><path class="mwbsu6bij wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:user-round-check"} {...others} />);
}

export default Component;

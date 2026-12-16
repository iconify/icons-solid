import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/w_xgxkb2m.css';
import '../../css/f/f0-_1hb2u.css';
import '../../css/k/kcombzblw.css';
import '../../css/r/rfrpzgbfj.css';
import '../../css/b/b9cf-1bua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="w_xgxkb2m wm-k"/><path class="f0-_1hb2u wm-a"/><path class="kcombzblw wm-k"/><path class="rfrpzgbfj"/><path class="b9cf-1bua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:forklift"} {...others} />);
}

export default Component;

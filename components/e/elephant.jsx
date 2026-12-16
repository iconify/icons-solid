import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/aari7ytrg.css';
import '../../css/i/i5hlkccea.css';
import '../../css/r/ryr3tuhtm.css';
import '../../css/q/qlacsrbjx.css';
import '../../css/b/b_yksfrim.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="aari7ytrg wm-shadow"/><path class="i5hlkccea"/><path class="ryr3tuhtm"/><path class="qlacsrbjx"/><path class="b_yksfrim"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:elephant"} {...others} />);
}

export default Component;

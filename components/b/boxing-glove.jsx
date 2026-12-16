import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jxpaydbjo.css';
import '../../css/j/jezfrrbza.css';
import '../../css/y/ymybsbzgr.css';
import '../../css/m/mfy2thq2m.css';
import '../../css/w/wkrmv8e4g.css';
import '../../css/y/yfa0bnrgw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="jxpaydbjo wm-shadow"/><path class="jezfrrbza"/><path class="ymybsbzgr"/><path class="mfy2thq2m"/><path class="wkrmv8e4g"/><path class="yfa0bnrgw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:boxing-glove"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/yzxgrogaf.css';
import '../../css/e/eaqqidcxh.css';
import '../../css/n/n7blcbowo.css';
import '../../css/h/hdyhhkbof.css';
import '../../css/x/x0_dfrbtw.css';
import '../../css/d/d79-0rbiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow yzxgrogaf"/><path class="eaqqidcxh"/><path class="n7blcbowo"/><path class="hdyhhkbof"/><path class="x0_dfrbtw"/><path class="d79-0rbiu wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:spray-can"} {...others} />);
}

export default Component;

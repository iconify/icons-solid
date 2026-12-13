import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ocxr2abfp.css';
import '../../css/g/gj14tq4vp.css';
import '../../css/w/wpk24mbul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ocxr2abfp"/><path class="gj14tq4vp"/><path class="wpk24mbul"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:nodejs"} {...others} />);
}

export default Component;

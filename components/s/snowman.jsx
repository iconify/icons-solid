import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-8oj9qpy.css';
import '../../css/m/me5di6b1u.css';
import '../../css/g/gyhrxq8cv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="n-8oj9qpy"/><path class="me5di6b1u"/><path class="gyhrxq8cv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:snowman"} {...others} />);
}

export default Component;

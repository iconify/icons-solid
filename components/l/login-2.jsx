import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q83ofxbkk.css';
import '../../css/p/pndcq9b5c.css';
import '../../css/o/o8vvx-uyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q83ofxbkk"/><path class="pndcq9b5c"/><path class="o8vvx-uyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:login-2"} {...others} />);
}

export default Component;

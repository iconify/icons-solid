import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t5yz3sbnc.css';
import '../../css/z/ze54v8n-f.css';
import '../../css/r/rs-zrjboj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t5yz3sbnc"/><path class="ze54v8n-f"/><path class="rs-zrjboj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-objects-bottom"} {...others} />);
}

export default Component;

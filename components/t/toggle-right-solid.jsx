import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/p/pszotxrzc.css';
import '../../css/o/ork2vi3sr.css';
import '../../css/m/mr60onbll.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="pszotxrzc"/><path class="ork2vi3sr wm-a"/><path class="mr60onbll wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toggle-right-solid"} {...others} />);
}

export default Component;

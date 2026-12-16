import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/irx1zob2f.css';
import '../../css/y/yx521xjxm.css';
import '../../css/n/nrn65051i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="irx1zob2f wm-shadow"/><path class="wm-shadow yx521xjxm"/><path class="nrn65051i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:list-start"} {...others} />);
}

export default Component;

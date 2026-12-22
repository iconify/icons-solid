import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uee4f6byn.css';
import '../../css/m/m93ufpblb.css';
import '../../css/n/n9mhfacyt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="uee4f6byn"/><path class="m93ufpblb"/><path class="n9mhfacyt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:route"} {...others} />);
}

export default Component;

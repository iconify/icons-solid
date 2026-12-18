import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f4z82d-xr.css';
import '../../css/v/v3xl5nbvt.css';
import '../../css/b/b95-vuh0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="f4z82d-xr"/><path class="v3xl5nbvt"/><path class="b95-vuh0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:car-key"} {...others} />);
}

export default Component;

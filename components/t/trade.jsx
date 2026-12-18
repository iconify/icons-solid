import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/c/cgvcurbtr.css';
import '../../css/k/k0z-chhol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="cgvcurbtr"/><path class="k0z-chhol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:trade"} {...others} />);
}

export default Component;

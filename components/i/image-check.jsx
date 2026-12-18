import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h-u9ngbpy.css';
import '../../css/f/f7rg7mb1y.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/u/u3uu5ybwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h-u9ngbpy"/><path class="f7rg7mb1y"/><path class="tgic7sbbo"/><path class="u3uu5ybwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-check"} {...others} />);
}

export default Component;

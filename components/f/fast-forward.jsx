import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/m/md5hbgkbg.css';
import '../../css/f/fir9r3jjn.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="md5hbgkbg"/><path class="fir9r3jjn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:fast-forward"} {...others} />);
}

export default Component;

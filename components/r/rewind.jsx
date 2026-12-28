import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/h/hk5m6n0wz.css';
import '../../css/a/a58yd3b9n.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="hk5m6n0wz"/><path class="a58yd3b9n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:rewind"} {...others} />);
}

export default Component;

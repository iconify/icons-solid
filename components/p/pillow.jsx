import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tgknal6pg.css';
import '../../css/i/ixf89oezp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tgknal6pg"/><path class="ixf89oezp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pillow"} {...others} />);
}

export default Component;

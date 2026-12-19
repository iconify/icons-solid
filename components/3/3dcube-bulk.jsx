import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqw3n3b-d.css';
import '../../css/y/ypczafbgn.css';
import '../../css/p/pqxjsqbre.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gqw3n3b-d"/><path class="ypczafbgn"/><path class="pqxjsqbre"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3dcube-bulk"} {...others} />);
}

export default Component;

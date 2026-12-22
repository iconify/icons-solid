import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/u-mxp05lc.css';
import '../../css/j/jr9dv7ide.css';
import '../../css/g/gqqv8z1uy.css';
import '../../css/e/e00ggccpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="u-mxp05lc"/><path class="jr9dv7ide"/><path class="gqqv8z1uy"/><path class="e00ggccpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:wine"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e-hqx1bso.css';
import '../../css/d/du5469dnm.css';
import '../../css/r/rehlcvbuq.css';

const viewBox = {"width":320,"height":320};
const content = `<g class="e-hqx1bso"><rect class="du5469dnm"/><path class="rehlcvbuq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:vramglass"} {...others} />);
}

export default Component;

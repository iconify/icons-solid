import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/chqmcgefu.css';
import '../../css/m/m2_icgdmd.css';
import '../../css/c/cleeembtk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="chqmcgefu"/><path class="m2_icgdmd"/><path class="cleeembtk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet"} {...others} />);
}

export default Component;

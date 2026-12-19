import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mfpipplbw.css';
import '../../css/e/eufxk7r2o.css';
import '../../css/d/d59gavlic.css';
import '../../css/j/j9afwbbul.css';
import '../../css/c/cwv8rbcbz.css';
import '../../css/v/v9x9nvbxv.css';
import '../../css/d/duvhuzbou.css';
import '../../css/m/mhtpvwb1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mfpipplbw"/><path class="eufxk7r2o"/><path class="d59gavlic"/><path clip-rule="evenodd" class="j9afwbbul"/><path class="cwv8rbcbz"/><path class="v9x9nvbxv"/><path class="duvhuzbou"/><path class="mhtpvwb1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:printer-slash-bulk"} {...others} />);
}

export default Component;

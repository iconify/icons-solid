import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xobv7kbjx.css';
import '../../css/o/oqfundmfs.css';
import '../../css/m/mganyabwf.css';
import '../../css/p/p5ykm1d-d.css';
import '../../css/v/v65ni1b0d.css';
import '../../css/i/ifres6bon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xobv7kbjx"/><path class="oqfundmfs"/><path class="mganyabwf"/><path class="p5ykm1d-d"/><path class="v65ni1b0d"/><path class="ifres6bon"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smart-car-bulk"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p579oyafd.css';
import '../../css/o/o4ryabs_c.css';
import '../../css/f/f16z4ohkc.css';
import '../../css/d/dq4rie5_r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="p579oyafd"/><path class="o4ryabs_c wm-a"/><path class="f16z4ohkc wm-k"/><path class="dq4rie5_r wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:peach-sketch"} {...others} />);
}

export default Component;

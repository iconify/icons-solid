import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsa-qmwju.css';
import '../../css/i/iwb-cqb_s.css';
import '../../css/g/g028aibbt.css';
import '../../css/x/xc508bcwk.css';
import '../../css/x/x084klcfo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vsa-qmwju"/><path class="iwb-cqb_s"/><path class="g028aibbt"/><path class="xc508bcwk"/><path class="x084klcfo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-edit-twotone"} {...others} />);
}

export default Component;

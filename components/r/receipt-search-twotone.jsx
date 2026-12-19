import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsa-qmwju.css';
import '../../css/t/tboei9bqv.css';
import '../../css/w/wqk_u-fqd.css';
import '../../css/i/iwb-cqb_s.css';
import '../../css/g/g028aibbt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vsa-qmwju"/><path class="tboei9bqv"/><path class="wqk_u-fqd"/><path class="iwb-cqb_s"/><path class="g028aibbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-search-twotone"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w2kjsorhy.css';
import '../../css/s/sinnu08dt.css';
import '../../css/u/umr88dbxu.css';
import '../../css/o/onsu33b3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="w2kjsorhy"/><path class="sinnu08dt"/><path class="umr88dbxu"/><path class="onsu33b3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:cloud-lightning"} {...others} />);
}

export default Component;

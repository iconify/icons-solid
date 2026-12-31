import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wgyecbc7x.css';
import '../../css/q/qv11s8c8i.css';
import '../../css/e/ewe-8cyie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wgyecbc7x"/><path class="qv11s8c8i"/><rect class="ewe-8cyie"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:warehouse-lock"} {...others} />);
}

export default Component;

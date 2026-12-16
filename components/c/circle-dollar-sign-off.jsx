import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z1s3-gb-z.css';
import '../../css/h/h7xr7e3au.css';
import '../../css/h/hpwpk61_q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z1s3-gb-z"/><path class="h7xr7e3au"/><path class="hpwpk61_q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:circle-dollar-sign-off"} {...others} />);
}

export default Component;

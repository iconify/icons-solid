import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t2l1hlbib.css';
import '../../css/v/vloawmbch.css';
import '../../css/k/k2iftj58s.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="t2l1hlbib"/><path class="vloawmbch"/><rect class="k2iftj58s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:atlas-ourplace"} {...others} />);
}

export default Component;

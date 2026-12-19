import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tzzbu-bhf.css';
import '../../css/n/n48ovjhqw.css';
import '../../css/t/tfi_kdbzx.css';
import '../../css/p/pzh0_hr3i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="tzzbu-bhf"/><path class="n48ovjhqw"/><path class="tfi_kdbzx"/><path class="pzh0_hr3i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:judge-twotone"} {...others} />);
}

export default Component;

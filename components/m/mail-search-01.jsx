import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/q/qoiw5mb4k.css';
import '../../css/q/qodfywy8p.css';
import '../../css/i/iqnfnmfdo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="qoiw5mb4k"/><path class="qodfywy8p"/><path class="iqnfnmfdo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"hugeicons:mail-search-01"} {...others} />);
}

export default Component;

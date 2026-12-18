import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/n/nd8a-8_8e.css';
import '../../css/t/tgl27kbuy.css';
import '../../css/n/n4cnu_bst.css';
import '../../css/l/lspnvrbxu.css';
import '../../css/m/m3eju-cko.css';
import '../../css/h/hiuijzlid.css';
import '../../css/n/n1shjubni.css';
import '../../css/j/jsx9ilbwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="nd8a-8_8e"/><path class="tgl27kbuy"/><path class="n4cnu_bst"/><path class="lspnvrbxu"/><path class="m3eju-cko"/><path class="hiuijzlid"/><path class="n1shjubni"/><path class="jsx9ilbwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:calendar"} {...others} />);
}

export default Component;

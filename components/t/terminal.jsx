import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/piiu_c_vm.css';
import '../../css/n/nfyn-py5x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="piiu_c_vm"/><path class="nfyn-py5x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:terminal"} {...others} />);
}

export default Component;

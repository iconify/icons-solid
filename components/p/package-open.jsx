import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pci-uga7i.css';
import '../../css/c/clks38bqo.css';
import '../../css/k/kmsxw3bap.css';
import '../../css/q/qaktv-bvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="pci-uga7i"/><path class="clks38bqo"/><path class="kmsxw3bap"/><path class="qaktv-bvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:package-open"} {...others} />);
}

export default Component;

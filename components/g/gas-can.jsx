import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m2pqqwwke.css';
import '../../css/v/vcbn-dbkp.css';
import '../../css/m/mloc6rbxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m2pqqwwke"/><path class="vcbn-dbkp"/><path class="mloc6rbxo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gas-can"} {...others} />);
}

export default Component;

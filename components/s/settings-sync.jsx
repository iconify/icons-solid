import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n2p3t3bzm.css';
import '../../css/t/tfzfqjf-a.css';
import '../../css/f/f7z5x_bhc.css';
import '../../css/n/nxobwlaew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n2p3t3bzm"/><path class="tfzfqjf-a"/><path class="f7z5x_bhc"/><path class="nxobwlaew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:settings-sync"} {...others} />);
}

export default Component;

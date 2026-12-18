import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kydrvza-i.css';
import '../../css/l/li8e946wa.css';
import '../../css/f/f7z5x_bhc.css';
import '../../css/n/nxobwlaew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kydrvza-i"/><path class="li8e946wa"/><path class="f7z5x_bhc"/><path class="nxobwlaew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mail-sync"} {...others} />);
}

export default Component;

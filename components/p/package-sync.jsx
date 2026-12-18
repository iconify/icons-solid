import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrp8qrbvx.css';
import '../../css/e/etv4ftvjh.css';
import '../../css/p/p825deb8z.css';
import '../../css/f/f7z5x_bhc.css';
import '../../css/n/nxobwlaew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vrp8qrbvx"/><path class="etv4ftvjh"/><line x1="8" x2="16" y1="5.25" y2="9.75"/><path class="p825deb8z"/><path class="f7z5x_bhc"/><path class="nxobwlaew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:package-sync"} {...others} />);
}

export default Component;

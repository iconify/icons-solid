import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q5wbgxkgw.css';
import '../../css/i/iry9ck4th.css';
import '../../css/p/pb-ggwbdw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q5wbgxkgw"/><path class="iry9ck4th"/><path class="pb-ggwbdw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-vertical"} {...others} />);
}

export default Component;

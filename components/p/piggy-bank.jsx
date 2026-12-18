import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qza3pnb7q.css';
import '../../css/z/z84t954fi.css';
import '../../css/w/wpwuphbas.css';
import '../../css/c/cv5o09cuh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qza3pnb7q"/><path class="z84t954fi"/><line x1="9.5" x2="12.5" y1="9.5" y2="9.5"/><circle class="wpwuphbas"/><path class="cv5o09cuh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:piggy-bank"} {...others} />);
}

export default Component;

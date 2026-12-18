import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m9dgfdckx.css';
import '../../css/h/hwk1ldbmg.css';
import '../../css/o/oig85rbsl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m9dgfdckx"/><path class="hwk1ldbmg"/><path class="oig85rbsl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:unfold-horizontal"} {...others} />);
}

export default Component;

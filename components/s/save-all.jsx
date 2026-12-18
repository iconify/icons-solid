import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3cm-kb9m.css';
import '../../css/t/tpl1vgssy.css';
import '../../css/b/bmb8xubrq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r3cm-kb9m"/><path class="tpl1vgssy"/><path class="bmb8xubrq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:save-all"} {...others} />);
}

export default Component;

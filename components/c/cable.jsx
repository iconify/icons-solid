import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nmr3wpyqj.css';
import '../../css/e/e8ivk88qh.css';
import '../../css/s/s4gbc5bbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nmr3wpyqj"/><path class="e8ivk88qh"/><path class="s4gbc5bbh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cable"} {...others} />);
}

export default Component;

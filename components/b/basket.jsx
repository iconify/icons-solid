import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bohcimbac.css';
import '../../css/o/oczkaacmp.css';
import '../../css/f/fz9wgmb0x.css';
import '../../css/a/arfwosbro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bohcimbac"/><path class="oczkaacmp"/><path class="fz9wgmb0x"/><path class="arfwosbro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:basket"} {...others} />);
}

export default Component;

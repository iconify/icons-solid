import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xsmdl50ww.css';
import '../../css/g/gb_8-f8re.css';
import '../../css/p/prb5tmuvx.css';
import '../../css/g/g8nhez9aa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xsmdl50ww"/><path class="gb_8-f8re"/><path class="prb5tmuvx"/><path class="g8nhez9aa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:luggage"} {...others} />);
}

export default Component;

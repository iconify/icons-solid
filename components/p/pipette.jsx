import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mzt_ykb1h.css';
import '../../css/a/aa4m-vh6w.css';
import '../../css/c/cd1w02bbt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mzt_ykb1h"/><path class="aa4m-vh6w"/><path class="cd1w02bbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pipette"} {...others} />);
}

export default Component;

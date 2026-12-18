import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h46wqbcbj.css';
import '../../css/b/bz_zzab1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h46wqbcbj"/><path class="bz_zzab1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:blend"} {...others} />);
}

export default Component;

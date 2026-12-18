import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eqw_60bvt.css';
import '../../css/x/xs8qqdbgj.css';
import '../../css/z/z6nv5gnwi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="eqw_60bvt"/><path class="xs8qqdbgj"/><path class="z6nv5gnwi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:airplay-audio"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/js5s-ccxh.css';
import '../../css/e/eg3n22bwi.css';
import '../../css/r/r_kav2vns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="js5s-ccxh"/><path class="eg3n22bwi"/><path class="r_kav2vns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:candle"} {...others} />);
}

export default Component;

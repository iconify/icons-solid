import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m4f3mgb0d.css';
import '../../css/t/tyg4hojqv.css';
import '../../css/s/svwru_bbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m4f3mgb0d"/><path class="tyg4hojqv"/><path class="svwru_bbs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-funnel"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n-6r8t3uc.css';
import '../../css/b/brc6oekaj.css';
import '../../css/a/avcmttbcv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n-6r8t3uc"/><path class="brc6oekaj"/><path class="avcmttbcv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:percent"} {...others} />);
}

export default Component;

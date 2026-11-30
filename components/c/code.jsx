import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tb1x-0_hf.css';
import '../../css/q/qo7sorbdo.css';
import '../../css/e/eeny4iwft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tb1x-0_hf"/><path class="qo7sorbdo"/><path class="eeny4iwft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:code"} {...others} />);
}

export default Component;

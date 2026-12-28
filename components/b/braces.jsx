import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/koh0f9dpi.css';
import '../../css/u/uvynk49pd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="koh0f9dpi"/><path class="uvynk49pd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:braces"} {...others} />);
}

export default Component;

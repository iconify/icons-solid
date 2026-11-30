import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/j/j6jipo1dt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k6aaedqcg"/><path class="zvwj1nbbq"/><path class="j6jipo1dt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:equal-not"} {...others} />);
}

export default Component;

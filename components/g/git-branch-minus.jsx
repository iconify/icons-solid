import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hxu8epb5d.css';
import '../../css/s/s6knaso7n.css';
import '../../css/h/hokn4yvtw.css';
import '../../css/e/e501tbp_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hxu8epb5d"/><path class="s6knaso7n"/><path class="hokn4yvtw"/><path class="e501tbp_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-branch-minus"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hpmo51byv.css';
import '../../css/j/jl9c4449t.css';
import '../../css/w/whi8wk9-n.css';
import '../../css/w/wxu98ygly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="hpmo51byv"/><path class="jl9c4449t"/><path class="whi8wk9-n"/><path class="wxu98ygly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:footprints"} {...others} />);
}

export default Component;

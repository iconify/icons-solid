import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h1le-4byf.css';
import '../../css/s/s4cgx5bxq.css';
import '../../css/e/epu080jrp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h1le-4byf"/><path class="s4cgx5bxq"/><path class="epu080jrp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bunsen-burner"} {...others} />);
}

export default Component;

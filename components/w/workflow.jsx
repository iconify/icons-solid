import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jajf_bcgi.css';
import '../../css/u/uwzpwlr0p.css';
import '../../css/s/sk7p9q68l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jajf_bcgi"/><path class="uwzpwlr0p"/><path class="sk7p9q68l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:workflow"} {...others} />);
}

export default Component;

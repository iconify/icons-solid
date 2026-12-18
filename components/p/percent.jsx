import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/py9d0lp9h.css';
import '../../css/j/jujagsblc.css';
import '../../css/g/gk2q9hcyz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="py9d0lp9h"/><path class="jujagsblc"/><path class="gk2q9hcyz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:percent"} {...others} />);
}

export default Component;

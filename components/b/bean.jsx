import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mdlosob1p.css';
import '../../css/q/qnuw_5beu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mdlosob1p"/><path class="qnuw_5beu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:bean"} {...others} />);
}

export default Component;

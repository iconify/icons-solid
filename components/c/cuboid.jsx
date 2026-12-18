import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bwfs0mcvv.css';
import '../../css/o/ocy_5ubri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bwfs0mcvv"/><path class="ocy_5ubri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cuboid"} {...others} />);
}

export default Component;

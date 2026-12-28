import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yn7i-qbnd.css';
import '../../css/r/rkrffcc5i.css';
import '../../css/x/xmp1rebda.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yn7i-qbnd"/><path class="rkrffcc5i"/><path class="xmp1rebda"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:clipboard-pen-line"} {...others} />);
}

export default Component;

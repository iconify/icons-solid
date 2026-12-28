import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/p_1bdccff.css';
import '../../css/k/kqi_qwbgv.css';
import '../../css/z/z5nnoyltf.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGRqx08d6T" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="p_1bdccff"/></mask></defs><g mask="url(#SVGRqx08d6T)" transform="translate(-.664 -.664)scale(1.083)"><path class="kqi_qwbgv"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="z5nnoyltf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:download"} {...others} />);
}

export default Component;

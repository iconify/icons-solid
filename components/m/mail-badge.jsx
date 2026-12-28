import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l6_cgyfhd.css';
import '../../css/y/yboj8jrsq.css';
import '../../css/a/a1tk7_bif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l6_cgyfhd"/><path class="yboj8jrsq"/><path class="a1tk7_bif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:mail-badge"} {...others} />);
}

export default Component;

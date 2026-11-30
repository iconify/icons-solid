import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w27z32btz.css';
import '../../css/f/fqog1j7os.css';
import '../../css/q/q9qrs6bit.css';
import '../../css/t/tu2u8s3uf.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGHzhlfc0k" clipPathUnits="userSpaceOnUse"><path class="w27z32btz"/></clipPath></defs><path class="fqog1j7os"/><g clip-path="url(#SVGHzhlfc0k)"><path class="q9qrs6bit"/></g><path class="tu2u8s3uf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:volcano"} {...others} />);
}

export default Component;

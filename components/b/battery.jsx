import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k39ifrbyi.css';
import '../../css/q/qw2pcz2py.css';
import '../../css/x/xbyr82gdz.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGto5avdhP" clipPathUnits="userSpaceOnUse"><path class="k39ifrbyi"/></clipPath></defs><path class="qw2pcz2py"/><g clip-path="url(#SVGto5avdhP)"><path class="xbyr82gdz"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:battery"} {...others} />);
}

export default Component;

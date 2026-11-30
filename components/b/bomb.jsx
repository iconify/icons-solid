import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/t/t2ldsubve.css';
import '../../css/v/vnhbuubid.css';
import '../../css/c/cjole0kch.css';
import '../../css/s/sat8u8buz.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4NjUFdLw" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="t2ldsubve"/></mask></defs><g mask="url(#SVG4NjUFdLw)" transform="translate(-.664 -.664)scale(1.083)"><path class="vnhbuubid"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="cjole0kch"/><path transform="translate(-.664 -.664)scale(1.083)" class="sat8u8buz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:bomb"} {...others} />);
}

export default Component;

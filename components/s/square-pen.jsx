import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/y2idi4w0i.css';
import '../../css/n/ntw803jox.css';
import '../../css/p/psehtwzcm.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGMKgMqbAM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y2idi4w0i"/></mask></defs><g mask="url(#SVGMKgMqbAM)" transform="translate(-.664 -.664)scale(1.083)"><path class="ntw803jox"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="psehtwzcm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:square-pen"} {...others} />);
}

export default Component;

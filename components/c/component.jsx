import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/ypv-alc0r.css';
import '../../css/i/izedwubfh.css';
import '../../css/o/onnqniq3n.css';
import '../../css/g/g3jbnsbcj.css';
import '../../css/o/ozs4glboh.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGx0JRZb5R" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ypv-alc0r"/></mask></defs><g mask="url(#SVGx0JRZb5R)" transform="translate(-.664 -.664)scale(1.083)"><path class="izedwubfh"/></g><g mask="url(#SVGx0JRZb5R)" transform="translate(-.664 -.664)scale(1.083)"><path class="onnqniq3n"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="g3jbnsbcj"/><path transform="translate(-.664 -.664)scale(1.083)" class="ozs4glboh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:component"} {...others} />);
}

export default Component;

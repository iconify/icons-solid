import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/e/e5g0nhqvk.css';
import '../../css/c/c9z__fbwn.css';
import '../../css/y/ywh_-abqs.css';
import '../../css/u/uef1xztfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGdI8KxbJt" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="e5g0nhqvk"/></mask></defs><g mask="url(#SVGdI8KxbJt)"><path class="c9z__fbwn"/></g><path class="ywh_-abqs"/><path class="uef1xztfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mails"} {...others} />);
}

export default Component;

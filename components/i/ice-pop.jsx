import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i-_typ40r.css';
import '../../css/b/b5u_41h_y.css';
import '../../css/k/k21k0ly4z.css';
import '../../css/x/xziqilbhp.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGais1DZFr" clipPathUnits="userSpaceOnUse"><path class="i-_typ40r"/></clipPath></defs><path class="b5u_41h_y"/><g clip-path="url(#SVGais1DZFr)"><path class="k21k0ly4z"/></g><path class="xziqilbhp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:ice-pop"} {...others} />);
}

export default Component;

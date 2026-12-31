import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/y/ywlqk53zr.css';
import '../../css/c/c0q1ulb5f.css';
import '../../css/d/ds2cexbpr.css';
import '../../css/e/egby0eb_y.css';
import '../../css/j/j92-8q-yb.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="ywlqk53zr"/><circle class="c0q1ulb5f"/><circle class="ds2cexbpr"/><path class="egby0eb_y"/><path class="j92-8q-yb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:pk-pb"} {...others} />);
}

export default Component;

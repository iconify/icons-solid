import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u1va4mphv.css';
import '../../css/l/lzhy30rix.css';
import '../../css/u/ukz-16w4u.css';
import '../../css/k/k5id7bctt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="u1va4mphv wm-shadow"/><path class="lzhy30rix wm-shadow"/><path class="ukz-16w4u"/><path class="k5id7bctt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-bear"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/i74dbibpe.css';
import '../../css/y/ym8tadrdf.css';
import '../../css/c/cvgbqx14o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="i74dbibpe wm-shadow"/><path class="wm-shadow ym8tadrdf"/><path class="cvgbqx14o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:rainbow"} {...others} />);
}

export default Component;

import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/y9o71ub4k.css';
import '../../css/b/b2166bz8r.css';
import '../../css/s/se3c13bin.css';
import '../../css/u/uubkzxirn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="y9o71ub4k"/><path class="b2166bz8r"/><path class="se3c13bin"/><path class="uubkzxirn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:brush-cleaning"} {...others} />);
}

export default Component;

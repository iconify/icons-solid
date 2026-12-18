import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pr52f_b5y.css';
import '../../css/f/ftfleppyb.css';
import '../../css/l/lxgiclw3k.css';
import '../../css/t/tnvshusni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="pr52f_b5y"><path class="ftfleppyb"/><path class="lxgiclw3k"/><path class="tnvshusni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wifi-medium"} {...others} />);
}

export default Component;
